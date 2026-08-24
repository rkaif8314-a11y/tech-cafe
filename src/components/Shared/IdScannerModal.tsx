import React, { useEffect, useRef, useState } from 'react';
import { Camera, X, CheckCircle2, ScanLine, Sparkles, AlertCircle } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';

interface IdScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanComplete: (roll: string, name: string) => void;
}

type ScannedData = { roll: string; name: string };

type Detector = {
  detect: (source: HTMLVideoElement | HTMLImageElement | ImageBitmap) => Promise<Array<{ rawValue: string }>>;
};

type DetectorWindow = Window & {
  BarcodeDetector?: new (options?: { formats?: string[] }) => Detector;
};

function parseScanValue(rawValue: string): ScannedData {
  const raw = rawValue.trim();
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const roll = String(parsed.roll ?? parsed.rollNumber ?? parsed.studentId ?? parsed.id ?? '').trim();
    const name = String(parsed.name ?? parsed.studentName ?? '').trim();
    if (roll) return { roll, name };
  } catch {
    // Campus QR codes are often plain text rather than JSON.
  }

  const rollMatch = raw.match(/(?:roll(?:\s*number)?|student\s*id|id)\s*[:=-]\s*([A-Za-z0-9-]+)/i);
  const nameMatch = raw.match(/name\s*[:=-]\s*([^|,;\n]+)/i);
  return {
    roll: (rollMatch?.[1] || raw.split(/[|,;\s]+/)[0] || '').trim(),
    name: (nameMatch?.[1] || '').trim(),
  };
}

export const IdScannerModal: React.FC<IdScannerModalProps> = ({ isOpen, onClose, onScanComplete }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const detectorRef = useRef<Detector | null>(null);
  const timerRef = useRef<number | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scannedData, setScannedData] = useState<ScannedData | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [cameraReady, setCameraReady] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setScanning(true);
    setScannedData(null);
    setErrorMessage('');
    setCameraReady(false);

    const stopCamera = () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      if (videoRef.current) videoRef.current.srcObject = null;
    };

    const saveScan = async (data: ScannedData) => {
      const currentUser = auth.currentUser;
      if (!currentUser) return;
      try {
        await setDoc(doc(db, 'profiles', currentUser.uid), {
          idScan: {
            roll: data.roll,
            name: data.name || currentUser.displayName || '',
            scannedAt: serverTimestamp(),
          },
          studentId: data.roll,
          ...(data.name ? { name: data.name } : {}),
          updatedAt: serverTimestamp(),
        }, { merge: true });
      } catch (error) {
        console.warn('Could not save ID scan:', error);
      }
    };

    const complete = async (data: ScannedData) => {
      if (cancelled || !data.roll) return;
      setScanning(false);
      setScannedData(data);
      await saveScan(data);
      stopCamera();
    };

    const start = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setErrorMessage('Camera access is not available in this browser. You can enter your ID manually.');
        setScanning(false);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setCameraReady(true);
        }

        const DetectorCtor = (window as DetectorWindow).BarcodeDetector;
        if (!DetectorCtor) {
          setErrorMessage('Automatic QR/barcode scanning is not supported by this browser. Keep the camera open and use manual ID entry below.');
          return;
        }

        detectorRef.current = new DetectorCtor({ formats: ['qr_code', 'code_128', 'code_39', 'ean_13', 'ean_8'] });
        timerRef.current = window.setInterval(async () => {
          if (!videoRef.current || !detectorRef.current || videoRef.current.readyState < 2 || !scanning) return;
          try {
            const results = await detectorRef.current.detect(videoRef.current);
            const value = results[0]?.rawValue;
            if (value) await complete(parseScanValue(value));
          } catch {
            // Keep scanning; a frame can be unavailable while the camera adjusts focus.
          }
        }, 350);
      } catch (error) {
        console.error('Camera permission failed:', error);
        setErrorMessage('Camera permission was denied or unavailable. Please allow camera access or enter your ID manually.');
        setScanning(false);
      }
    };

    void start();
    return () => {
      cancelled = true;
      stopCamera();
    };
  }, [isOpen, scanning]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#2D342E]/75 backdrop-blur-sm">
      <div className="relative w-full max-w-sm bg-[#2D342E] rounded-3xl overflow-hidden text-[#FDFCF7] shadow-2xl border border-[#3D473E]">
        <div className="flex items-center justify-between p-4 border-b border-[#3D473E]">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#D4A373]" />
            <h3 className="font-serif font-semibold text-sm">Scan ID Card</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-[#A59E8C] hover:text-white hover:bg-[#3D473E] transition" aria-label="Close scanner">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative h-72 bg-[#111612] overflow-hidden">
          <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover" muted playsInline />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-[78%] h-40 border-2 border-dashed border-[#D4A373] rounded-2xl shadow-[0_0_0_999px_rgba(17,22,18,.35)]">
              <div className="absolute left-3 right-3 top-1/2 h-0.5 bg-[#D4A373] shadow-[0_0_12px_#D4A373]" />
              <div className="absolute -top-7 left-0 text-[10px] font-semibold text-[#FAEDCD]">Place QR / barcode inside the frame</div>
            </div>
          </div>
          {!cameraReady && scanning && !errorMessage && (
            <div className="absolute inset-0 grid place-items-center bg-[#111612]/80">
              <div className="flex flex-col items-center gap-2 text-xs"><ScanLine className="w-8 h-8 text-[#D4A373] animate-pulse" />Starting camera…</div>
            </div>
          )}
          {scannedData && (
            <div className="absolute inset-0 grid place-items-center bg-[#111612]/70">
              <div className="text-center"><CheckCircle2 className="w-10 h-10 mx-auto text-[#FAEDCD]" /><p className="mt-2 text-sm font-bold">ID detected</p><p className="text-xs text-[#E8E4D9]">{scannedData.roll}</p></div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-[#3D473E] space-y-3">
          {errorMessage && (
            <div className="flex gap-2 items-start rounded-xl bg-[#45382A] p-3 text-xs text-[#FAEDCD]">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {scannedData ? (
            <button onClick={() => { onScanComplete(scannedData.roll, scannedData.name); onClose(); }} className="w-full py-3 bg-[#4A5D4E] hover:bg-[#3A4D3E] text-white font-semibold rounded-2xl flex items-center justify-center gap-2 shadow-md transition">
              <Sparkles className="w-4 h-4 text-[#D4A373]" />
              Use & Save ID ({scannedData.roll})
            </button>
          ) : (
            <p className="text-center text-xs text-[#A59E8C]">{scanning ? 'Scanning for your campus QR / barcode…' : 'Scanner stopped.'}</p>
          )}

          <button onClick={onClose} className="w-full py-2 text-xs font-semibold text-[#A59E8C] hover:text-white">Cancel & Enter Manually</button>
        </div>
      </div>
    </div>
  );
};
