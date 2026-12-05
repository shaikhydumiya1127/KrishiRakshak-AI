import React, { useCallback, useRef, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Camera, Upload, X, RefreshCw } from 'lucide-react';
import { cn, resizeImage } from '../utils';
import { translations } from '../translations';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
  isProcessing: boolean;
  language: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, isProcessing, language }) => {
  const t = translations[language] || translations.English;
  const [preview, setPreview] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      const resized = await resizeImage(file, 224, 224);
      setPreview(resized);
      onImageSelected(resized);
    }
  }, [onImageSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png'] },
    multiple: false,
    disabled: isProcessing
  });

  const startCamera = async () => {
    setShowCamera(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      setShowCamera(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = 224;
        canvasRef.current.height = 224;
        context.drawImage(videoRef.current, 0, 0, 224, 224);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setPreview(dataUrl);
        onImageSelected(dataUrl);
        stopCamera();
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setShowCamera(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {!showCamera ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            {...getRootProps()}
            className={cn(
              "border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all min-h-[200px]",
              isDragActive ? "border-emerald-500 bg-emerald-50" : "border-zinc-200 hover:border-emerald-400 hover:bg-zinc-50",
              isProcessing && "opacity-50 cursor-not-allowed"
            )}
          >
            <input {...getInputProps()} />
            <Upload className="w-10 h-10 text-zinc-400 mb-4" />
            <p className="text-sm font-medium text-zinc-600">
              {isDragActive ? t.uploader.dropActive : t.uploader.drop}
            </p>
            <p className="text-xs text-zinc-400 mt-2">JPG, PNG up to 10MB</p>
          </div>

          <button
            onClick={startCamera}
            disabled={isProcessing}
            className="border-2 border-zinc-200 rounded-2xl p-8 flex flex-col items-center justify-center hover:border-emerald-400 hover:bg-zinc-50 transition-all min-h-[200px] disabled:opacity-50"
          >
            <Camera className="w-10 h-10 text-zinc-400 mb-4" />
            <p className="text-sm font-medium text-zinc-600">{t.uploader.camera}</p>
            <p className="text-xs text-zinc-400 mt-2">{t.uploader.cameraSub}</p>
          </button>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden bg-black aspect-square max-w-md mx-auto">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4">
            <button
              onClick={capturePhoto}
              className="w-16 h-16 rounded-full bg-white border-4 border-emerald-500 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-500" />
            </button>
            <button
              onClick={stopCamera}
              className="absolute right-6 bottom-6 p-3 rounded-full bg-zinc-800/50 text-white hover:bg-zinc-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}

      {preview && !showCamera && (
        <div className="relative rounded-2xl overflow-hidden border border-zinc-200 aspect-square max-w-xs mx-auto group">
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          <button
            onClick={() => setPreview(null)}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
