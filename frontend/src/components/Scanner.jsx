import { useState } from 'react';
import { UploadCloud, Camera, CheckCircle, AlertTriangle, Info, Map, ShieldAlert, Syringe, HeartPulse, Download, ArrowRight, ShieldCheck, Activity, Leaf, ThumbsUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Scanner() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processImage(URL.createObjectURL(e.target.files[0]));
    }
    // Reset the input value so the same file can be selected again
    e.target.value = null;
  };

  const processImage = (imageUrl) => {
    setSelectedImage(imageUrl);
    setIsScanning(true);
    setScanResult(null);

    // Simulate Advanced AI Processing Time
    setTimeout(() => {
      setIsScanning(false);
      
      const isHealthy = Math.random() > 0.5;

      if (isHealthy) {
        setScanResult({
          isHealthy: true,
          disease: 'Healthy Crop',
          confidence: 98.7,
          severity: 'None',
          affectedArea: '0%',
          description: 'The leaf structure appears healthy with no visible signs of pathogen infection, nutrient deficiency, or pest damage.',
          preventiveMeasures: [
            'Continue current watering and fertilization schedule.',
            'Maintain regular monitoring for early detection.',
            'Ensure adequate spacing between plants for optimal airflow.'
          ]
        });
      } else {
        setScanResult({
          isHealthy: false,
          disease: 'Early Blight (Alternaria solani)',
          confidence: 96.4,
          severity: 'Moderate', // Low, Moderate, High, Critical
          affectedArea: '32%',
          recoveryTime: '7-10 Days',
          description: 'A fungal disease characterized by small, dark, necrotic lesions with concentric rings on older leaves.',
          organicTreatment: [
            'Apply copper-based fungicides or Bacillus subtilis.',
            'Prune affected lower leaves to improve air circulation.',
            'Use Neem oil mixed with baking soda every 5 days.'
          ],
          chemicalTreatment: [
            'Apply chlorothalonil or mancozeb based fungicides.',
            'Rotate with azoxystrobin to prevent resistance.'
          ],
          preventiveMeasures: [
            'Ensure 3-year crop rotation with non-solanaceous crops.',
            'Use drip irrigation instead of overhead sprinklers.',
            'Mulch to prevent soil-borne spores from splashing onto leaves.'
          ]
        });
      }
    }, 2500);
  };

  // Drag and drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processImage(URL.createObjectURL(e.dataTransfer.files[0]));
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">AI Disease Scanner</h2>
        <p className="text-gray-500 mt-2 text-lg">Upload high-resolution leaf images for instant deep-learning pathogen analysis.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Upload & Preview */}
        <div className="lg:col-span-5 space-y-6">
          <div 
            className={`bg-white border-2 border-dashed rounded-3xl p-10 text-center transition-all duration-300 relative overflow-hidden group ${
              dragActive ? 'border-brand bg-brand/5 scale-105' : 'border-gray-200 hover:border-brand hover:bg-gray-50'
            }`}
            onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
          >
            {isScanning && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 animate-in fade-in">
                <div className="w-16 h-16 border-4 border-brand/30 border-t-brand rounded-full animate-spin mb-4"></div>
                <h3 className="text-brand font-bold text-lg animate-pulse">Neural Net Processing...</h3>
                <p className="text-sm text-gray-500 mt-1">Analyzing cellular structures and pathogen signatures</p>
              </div>
            )}

            {!selectedImage ? (
              <div className="flex flex-col items-center justify-center space-y-4 py-12">
                <div className="w-20 h-20 bg-brand/10 text-brand rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-10 h-10" />
                </div>
                <div>
                  <p className="text-xl font-bold text-gray-700">Drag & Drop leaf image</p>
                  <p className="text-sm text-gray-400 mt-2">Supports JPG, PNG, WEBP (Max 10MB)</p>
                </div>
                <div className="flex items-center gap-4 mt-8 w-full justify-center">
                  <label className="bg-brand text-white px-6 py-3 rounded-xl font-bold cursor-pointer shadow-float hover:scale-105 transition-transform flex items-center gap-2">
                    <UploadCloud className="w-5 h-5" /> Browse Files
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                  </label>
                  <label className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold cursor-pointer shadow-lg hover:scale-105 transition-transform flex items-center gap-2">
                    <Camera className="w-5 h-5" /> Camera
                    <input type="file" className="hidden" accept="image/*" capture="environment" onChange={handleImageChange} />
                  </label>
                </div>
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden shadow-lg group">
                <img src={selectedImage} alt="Crop Scan" className="w-full h-80 object-cover" />
                
                {/* Simulated Heatmap Overlay (Shows only when scan is complete) */}
                {scanResult && !scanResult.isHealthy && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="absolute inset-0 bg-gradient-to-tr from-red-500/40 via-transparent to-transparent mix-blend-overlay pointer-events-none"
                  />
                )}
                {scanResult && scanResult.isHealthy && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="absolute inset-0 bg-gradient-to-tr from-green-500/20 via-transparent to-transparent mix-blend-overlay pointer-events-none"
                  />
                )}

                {!isScanning && (
                   <label className="absolute bottom-4 right-4 bg-gray-900/80 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer hover:bg-gray-900 transition-colors shadow-lg flex items-center gap-2">
                     <Camera className="w-4 h-4" /> Scan Another
                     <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                   </label>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Advanced Results */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!scanResult && !isScanning && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col items-center justify-center text-center p-12 bg-white rounded-3xl shadow-soft border border-gray-100">
                <ShieldCheck className="w-24 h-24 text-gray-200 mb-6" />
                <h3 className="text-2xl font-bold text-gray-400">Awaiting Image</h3>
                <p className="text-gray-400 mt-2 max-w-sm">Upload a leaf image to generate a comprehensive AI disease pathology report.</p>
              </motion.div>
            )}

            {scanResult && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                
                {/* Header Metrics */}
                <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-gray-100">
                  <div className="px-4 text-center">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Confidence</p>
                    <p className="text-3xl font-black text-brand flex items-center justify-center gap-1">
                      {scanResult.confidence}%
                    </p>
                  </div>
                  <div className="px-4 text-center">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Severity</p>
                    <p className={`text-xl font-black mt-2 ${scanResult.isHealthy ? 'text-green-500' : scanResult.severity === 'Moderate' ? 'text-orange-500' : 'text-red-500'}`}>
                      {scanResult.severity}
                    </p>
                  </div>
                  <div className="px-4 text-center hidden md:block">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Affected Area</p>
                    <p className="text-xl font-black text-gray-900 mt-2">{scanResult.affectedArea}</p>
                  </div>
                  <div className="px-4 text-center hidden md:block">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Recovery</p>
                    <p className={`text-xl font-black mt-2 ${scanResult.isHealthy ? 'text-gray-400' : 'text-blue-600'}`}>{scanResult.recoveryTime || 'N/A'}</p>
                  </div>
                </div>

                {/* Primary Diagnosis */}
                <div className={`p-8 rounded-3xl border shadow-sm relative overflow-hidden ${scanResult.isHealthy ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-100' : 'bg-gradient-to-br from-red-50 to-orange-50 border-red-100'}`}>
                  <div className={`absolute top-0 right-0 w-32 h-32 opacity-5 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 ${scanResult.isHealthy ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <div className="flex items-start gap-4 relative z-10">
                    <div className={`p-3 rounded-2xl text-white shadow-lg ${scanResult.isHealthy ? 'bg-green-500 shadow-green-500/30' : 'bg-red-500 shadow-red-500/30'}`}>
                       {scanResult.isHealthy ? <ThumbsUp className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8" />}
                    </div>
                    <div>
                      <h3 className={`text-sm font-bold tracking-widest uppercase mb-1 ${scanResult.isHealthy ? 'text-green-600' : 'text-red-500'}`}>{scanResult.isHealthy ? 'Analysis Result' : 'Primary Diagnosis'}</h3>
                      <h2 className="text-3xl font-extrabold text-gray-900">{scanResult.disease}</h2>
                      <p className="text-gray-600 mt-3 font-medium leading-relaxed">{scanResult.description}</p>
                    </div>
                  </div>
                </div>

                {/* Treatment Grid */}
                {!scanResult.isHealthy && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Organic Treatment */}
                    <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 relative overflow-hidden group hover:border-brand transition-colors">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-green-100 p-2.5 rounded-xl text-green-600"><Leaf className="w-5 h-5" /></div>
                        <h3 className="text-lg font-bold text-gray-900">Organic Treatment</h3>
                      </div>
                      <ul className="space-y-3">
                        {scanResult.organicTreatment.map((step, idx) => (
                          <li key={idx} className="flex gap-3 text-sm text-gray-600 font-medium">
                            <CheckCircle className="w-4 h-4 text-brand flex-shrink-0 mt-0.5" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Chemical Treatment */}
                    <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 relative overflow-hidden group hover:border-blue-500 transition-colors">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600"><Syringe className="w-5 h-5" /></div>
                        <h3 className="text-lg font-bold text-gray-900">Chemical Treatment</h3>
                      </div>
                      <ul className="space-y-3">
                        {scanResult.chemicalTreatment.map((step, idx) => (
                          <li key={idx} className="flex gap-3 text-sm text-gray-600 font-medium">
                            <AlertTriangle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Preventive Measures */}
                <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-gray-400" /> Preventive Measures
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {scanResult.preventiveMeasures.map((measure, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-2xl p-4 text-sm font-medium text-gray-700">
                        {measure}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-4 mt-6">
                  <button className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors flex items-center gap-2">
                    <Download className="w-5 h-5" /> Export PDF Report
                  </button>
                  {!scanResult.isHealthy && (
                    <button className="bg-brand text-white px-8 py-3 rounded-xl font-bold shadow-float hover:scale-105 transition-all flex items-center gap-2">
                      Schedule Treatment <ArrowRight className="w-5 h-5" />
                    </button>
                  )}
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
