import { useState } from "react";
import { Upload, Image as ImageIcon, Loader2, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";

export function UploadZone() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'success'>('idle');
  const [, setLocation] = useLocation();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Simulate upload
    setUploadState('uploading');
    setTimeout(() => {
      setUploadState('success');
      setTimeout(() => setLocation("/editor"), 800);
    }, 2000);
  };

  const handleManualUpload = () => {
     setUploadState('uploading');
     setTimeout(() => {
      setUploadState('success');
      setTimeout(() => setLocation("/editor"), 800);
    }, 2000);
  };

  return (
    <section className="py-20 bg-black/20 border-y border-white/5">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Try it yourself</h2>
        <p className="text-muted-foreground mb-12 max-w-xl mx-auto">
          Drag and drop your AI generated images to see the magic happen.
        </p>

        <div className="max-w-3xl mx-auto">
          <div 
            className={cn(
              "relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300 ease-out",
              isDragging 
                ? "border-primary bg-primary/5 scale-[1.02]" 
                : "border-white/10 hover:border-white/20 bg-white/2",
              uploadState === 'success' && "border-green-500/50 bg-green-500/5"
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center gap-6">
              <div className={cn(
                "w-20 h-20 rounded-full flex items-center justify-center transition-colors",
                uploadState === 'idle' ? "bg-white/5 text-muted-foreground" :
                uploadState === 'uploading' ? "bg-primary/20 text-primary" :
                "bg-green-500/20 text-green-500"
              )}>
                {uploadState === 'idle' && <Upload className="w-10 h-10" />}
                {uploadState === 'uploading' && <Loader2 className="w-10 h-10 animate-spin" />}
                {uploadState === 'success' && <FileCheck className="w-10 h-10" />}
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-medium text-foreground">
                  {uploadState === 'idle' && "Drop your image here"}
                  {uploadState === 'uploading' && "Processing..."}
                  {uploadState === 'success' && "Image ready!"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {uploadState === 'idle' && "Supports JPG, PNG, WEBP up to 10MB"}
                  {uploadState === 'uploading' && "Analysing composition and lighting..."}
                  {uploadState === 'success' && "Redirecting to editor..."}
                </p>
              </div>

              {uploadState === 'idle' && (
                <Button variant="secondary" className="mt-4" onClick={handleManualUpload}>
                  <ImageIcon className="w-4 h-4 mr-2" /> Select File
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}