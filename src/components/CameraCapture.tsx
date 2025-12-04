'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Camera, Zap, ZapOff, RotateCw, Upload } from 'lucide-react';
import type { AssetType } from '@/types';

interface CameraCaptureProps {
  assetType: AssetType;
  onCapture: (imageData: string) => void;
  onBack: () => void;
}

export function CameraCapture({ assetType, onCapture, onBack }: CameraCaptureProps) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [error, setError] = useState<string | null>(null);
  const [showCameraOption, setShowCameraOption] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getAssetLabel = (type: AssetType) => {
    const labels: Record<AssetType, string> = {
      'hvac': 'HVAC System',
      'water-heater': 'Water Heater',
      'furnace': 'Furnace',
      'roof': 'Roof',
      'dishwasher': 'Dishwasher'
    };
    return labels[type];
  };

  useEffect(() => {
    // Don't auto-start camera, let user choose
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError(null);
      setShowCameraOption(false);
    } catch (err) {
      console.error('Camera access error:', err);
      setError('Camera access not available. Please upload a photo instead.');
      setShowCameraOption(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg', 0.9);
        onCapture(imageData);
      }
    }
  };

  const toggleFlash = () => {
    setFlashEnabled(!flashEnabled);
    // Note: Flash control would require advanced camera API access
  };

  const switchCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setFacingMode(facingMode === 'user' ? 'environment' : 'user');
    // Restart camera with new facing mode
    setTimeout(() => startCamera(), 100);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result as string;
        onCapture(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-black relative">
      {/* Video Stream */}
      {!showCameraOption && !error && (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <canvas ref={canvasRef} className="hidden" />

      {/* Initial Choice Screen */}
      {showCameraOption && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
          <div className="text-center px-6 max-w-md">
            <Camera className="w-20 h-20 text-purple-500 mx-auto mb-6" />
            <h2 className="text-2xl text-white mb-3">Capture Data Plate</h2>
            <p className="text-gray-400 mb-8">
              Find the data sticker on your {getAssetLabel(assetType).toLowerCase()} and take a photo, 
              or upload an existing image.
            </p>
            <div className="space-y-3">
              <button
                onClick={startCamera}
                className="w-full px-6 py-4 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors flex items-center justify-center gap-3"
              >
                <Camera className="w-5 h-5" />
                Open Camera
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full px-6 py-4 bg-white/10 text-white border border-white/20 rounded-xl hover:bg-white/20 transition-colors flex items-center justify-center gap-3"
              >
                <Upload className="w-5 h-5" />
                Upload from Gallery
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Fallback */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-center px-6 max-w-md">
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Camera className="w-10 h-10 text-red-500" />
            </div>
            <h2 className="text-xl text-white mb-3">Camera Not Available</h2>
            <p className="text-gray-400 mb-8">{error}</p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-4 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors flex items-center gap-3 mx-auto"
            >
              <Upload className="w-5 h-5" />
              Upload Photo
            </button>
          </div>
        </div>
      )}

      {/* Overlay Guide Box - Only show when camera is active */}
      {stream && !error && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="h-full flex flex-col items-center justify-center px-4">
            <div className="relative w-full max-w-sm aspect-[4/3] border-4 border-white rounded-2xl shadow-2xl">
              {/* Corner Markers */}
              <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-purple-500 rounded-tl-xl"></div>
              <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-purple-500 rounded-tr-xl"></div>
              <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-purple-500 rounded-bl-xl"></div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-purple-500 rounded-br-xl"></div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent px-4 py-4">
        <div className="flex items-center justify-between text-white">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-center flex-1">
            <div className="text-sm opacity-75">Adding {getAssetLabel(assetType)}</div>
          </div>
          <div className="w-10"></div>
        </div>
      </div>

      {/* Instructions - Only show when camera is active */}
      {stream && !error && (
        <div className="absolute top-20 left-0 right-0 px-4 pointer-events-none">
          <div className="bg-black/70 backdrop-blur-sm text-white rounded-xl p-4 max-w-sm mx-auto">
            <p className="text-sm text-center">
              Align the white data sticker or plate within the frame. Make sure the text is clear and readable.
            </p>
          </div>
        </div>
      )}

      {/* Bottom Controls - Only show when camera is active */}
      {stream && !error && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-8">
          <div className="flex items-center justify-between max-w-sm mx-auto">
            {/* Flash Toggle */}
            <button
              onClick={toggleFlash}
              className="w-14 h-14 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors text-white"
            >
              {flashEnabled ? <Zap className="w-6 h-6" /> : <ZapOff className="w-6 h-6" />}
            </button>

            {/* Capture Button */}
            <button
              onClick={capturePhoto}
              className="w-20 h-20 rounded-full bg-white border-4 border-gray-300 hover:bg-gray-100 transition-all shadow-xl flex items-center justify-center"
            >
              <div className="w-16 h-16 rounded-full bg-white border-2 border-gray-900"></div>
            </button>

            {/* Camera Switch */}
            <button
              onClick={switchCamera}
              className="w-14 h-14 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors text-white"
            >
              <RotateCw className="w-6 h-6" />
            </button>
          </div>

          {/* Upload Alternative */}
          <div className="text-center mt-6">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-white text-sm underline hover:text-gray-300 transition-colors"
            >
              Or upload from gallery
            </button>
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
}