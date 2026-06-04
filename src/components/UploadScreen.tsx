/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Film, FileVideo, CheckCircle, AlertCircle, Sparkles, Trophy } from 'lucide-react';
import { Card, Button } from './SharedComponents';
import { StrokeType } from '../types';

interface UploadScreenProps {
  onUploadComplete: (stroke: StrokeType) => void;
}

export default function UploadScreen({ onUploadComplete }: UploadScreenProps) {
  const [selectedStroke, setSelectedStroke] = useState<StrokeType>('forehand');
  const [videoAsset, setVideoAsset] = useState<{ name: string; size: string; duration: number } | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processVideoFile = (file: File) => {
    // Validate type
    if (!file.type.startsWith('video/')) {
      alert('Invalid File Type: Please upload a valid training video file (MP4, MOV, WebM).');
      return;
    }

    // Since we cannot read exact duration of arbitrary file without loading it,
    // we simulate realistic properties but check size.
    const mockDuration = Math.floor(Math.random() * 25) + 8; // Simulate 8-33s duration
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);

    if (file.size > 80 * 1024 * 1024) {
      alert('Video File Too Large: Please select a training clip under 80MB (recommended under 60 seconds total length).');
      return;
    }

    setVideoAsset({
      name: file.name,
      size: `${sizeInMB} MB`,
      duration: mockDuration,
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processVideoFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processVideoFile(e.target.files[0]);
    }
  };

  // Pre-load a sample clip for ease of testing!
  const loadSampleClip = () => {
    setVideoAsset({
      name: `sample_junior_${selectedStroke}_clip.mp4`,
      size: '14.2 MB',
      duration: 15,
    });
  };

  const handleUploadSubmit = () => {
    if (!videoAsset) return;
    setIsUploading(true);
    setUploadProgress(10);
    setStatusMessage('Spawning AI processing container...');

    // Stage 1
    setTimeout(() => {
      setUploadProgress(35);
      setStatusMessage('Extracting anatomical keypoints & shoulder angles...');
    }, 600);

    // Stage 2
    setTimeout(() => {
      setUploadProgress(65);
      setStatusMessage('Classifying racquet trajectory vectors...');
    }, 1200);

    // Stage 3
    setTimeout(() => {
      setUploadProgress(90);
      setStatusMessage('Comparing setup with clay-court pro templates...');
    }, 1800);

    // Completion
    setTimeout(() => {
      setUploadProgress(100);
      setStatusMessage('Compiling feedback & prescribed drill pathways!');
      setTimeout(() => {
        setIsUploading(false);
        setVideoAsset(null);
        setUploadProgress(0);
        onUploadComplete(selectedStroke);
      }, 500);
    }, 2400);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-court-accentSoft text-court-accent px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider">
            Step 1 · Swing Analysis
          </span>
        </div>
        
        <h1 className="text-3xl font-extrabold tracking-tight text-court-ink font-display mb-2">
          Upload Your Swing
        </h1>
        <p className="text-sm font-medium text-court-inkSoft leading-relaxed mb-6">
          Select your tennis stroke class and upload a clear 5 to 60-second clip taken from a side profile view. Our intelligent computer vision analyzer will deconstruct your biomechanical form index!
        </p>

        {/* Selected stroke selector pills */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {(['forehand', 'backhand', 'serve'] as StrokeType[]).map((stroke) => (
            <button
              key={stroke}
              type="button"
              onClick={() => {
                setSelectedStroke(stroke);
                // If they changed stroke and had a sample loaded, update sample name
                if (videoAsset && videoAsset.name.startsWith('sample_junior_')) {
                  setVideoAsset({
                    name: `sample_junior_${stroke}_clip.mp4`,
                    size: '14.2 MB',
                    duration: stroke === 'serve' ? 12 : 15,
                  });
                }
              }}
              className={`py-3 px-4 rounded-xl font-bold uppercase text-xs tracking-wider border transition-all cursor-pointer ${
                selectedStroke === stroke
                  ? 'bg-court-brand text-white border-transparent shadow-sm'
                  : 'bg-court-card text-court-inkSoft border-court-border hover:bg-court-cardAlt/50'
              }`}
            >
              🎾 {stroke}
            </button>
          ))}
        </div>

        {/* Upload Container Box */}
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center min-h-[300px] text-center transition-all ${
            dragActive
              ? 'border-court-accent bg-court-accentSoft/20 scale-[1.01]'
              : 'border-court-border bg-court-card hover:bg-court-cardAlt/20'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            onChange={handleFileInput}
            className="hidden"
          />

          <AnimatePresence mode="wait">
            {isUploading ? (
              <motion.div
                key="uploading-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center w-full max-w-sm px-4"
              >
                {/* Visual Tennis Radar Loader */}
                <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
                  {/* Outer radar ring */}
                  <div className="absolute inset-0 border-4 border-court-accent/20 rounded-full animate-ping" />
                  {/* Glowing core rotater */}
                  <div className="absolute inset-0 border-4 border-t-court-accent border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
                  <div className="absolute inset-2 border-2 border-b-court-brand border-t-transparent border-r-transparent border-l-transparent rounded-full animate-spin [animation-duration:3s]" />
                  {/* Center tennis ball icon */}
                  <div className="w-12 h-12 rounded-full bg-court-lime flex items-center justify-center shadow-inner">
                    <span className="text-xl">🎾</span>
                  </div>
                </div>

                <h3 className="font-extrabold text-court-ink font-display text-lg mb-2">
                  Analyzing Performance Data
                </h3>
                <div className="w-full bg-court-cardAlt h-2.5 rounded-full overflow-hidden mb-3 border border-court-border/40">
                  <div
                    className="bg-court-accent h-full rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-court-accent uppercase tracking-wider animate-pulse">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{statusMessage}</span>
                </div>
              </motion.div>
            ) : videoAsset ? (
              <motion.div
                key="attached-state"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-court-good/10 text-court-good flex items-center justify-center mb-4">
                  <FileVideo className="w-8 h-8" />
                </div>
                <h3 className="font-extrabold text-court-ink text-base mb-1 truncate max-w-[280px]">
                  {videoAsset.name}
                </h3>
                <p className="text-xs font-semibold text-court-inkSoft mb-4">
                  Size: {videoAsset.size} &middot; Estimated Length: {videoAsset.duration}s
                </p>

                <div className="bg-court-good/10 border border-court-good/20 rounded-xl px-4 py-2 flex items-center gap-2 mb-6">
                  <CheckCircle className="w-4 h-4 text-court-good" />
                  <span className="text-xs font-bold text-court-good">Ready for deep-court review!</span>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setVideoAsset(null)}
                    className="px-4 py-2 text-xs font-bold text-court-inkFaint hover:text-court-ink underline cursor-pointer"
                  >
                    Remove clip
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-court-cardAlt flex items-center justify-center text-court-inkFaint mb-4 cursor-pointer hover:bg-court-border/30 transition-all" onClick={() => fileInputRef.current?.click()}>
                  <Upload className="w-6 h-6 text-court-inkSoft" />
                </div>
                <h3 className="font-extrabold text-court-ink text-lg mb-1">
                  Drag & Drop swing video
                </h3>
                <p className="text-xs font-medium text-court-inkSoft max-w-sm mb-6 leading-relaxed">
                  Support MP4, MOV files. For quickest compilation, use side-profile recordings taken inside the baseline.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    label="Choose File"
                    kind="secondary"
                    onClick={() => fileInputRef.current?.click()}
                    icon={<Film className="w-4 h-4" />}
                  />
                  <Button
                    label="Use Pro Demo Clip"
                    kind="accent"
                    onClick={loadSampleClip}
                    icon={<Trophy className="w-4 h-4 text-court-lime" />}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Warning Badge & Helper */}
        <div className="mt-4 bg-court-cardAlt border border-court-border rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-court-accent shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-extrabold text-court-ink uppercase tracking-wide">
              Anatomical Alignment Note
            </h4>
            <p className="text-xs font-semibold text-court-inkSoft leading-relaxed mt-0.5">
              Make sure your player is fully in the optical frame during the backswing and follow-through. Avoid bright direct backlighting behind the opposite court gridline.
            </p>
          </div>
        </div>

        {/* Submit to engine button */}
        <div className="mt-8">
          <Button
            label={isUploading ? "Initializing Processing Pipeline..." : `Analyze Junior's ${selectedStroke.toUpperCase()}`}
            onClick={handleUploadSubmit}
            disabled={!videoAsset || isUploading}
            kind="primary"
            className="w-full text-base font-bold select-none"
          />
        </div>
      </motion.div>
    </div>
  );
}
