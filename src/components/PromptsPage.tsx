import React, { useState } from 'react';
import { useAppStore } from '../store';
import { DesignPrompt, Trend, Event } from '../types';
import { apiService } from '../services/api';
import { 
  Shirt, 
  Image, 
  Bed, 
  Coffee, 
  Crown, 
  Tag, 
  Magnet, 
  Smartphone, 
  ShoppingBag, 
  BookOpen, 
  Key, 
  Palette, 
  Calendar, 
  Bookmark, 
  CircleDot,
  Download,
  RefreshCw
} from 'lucide-react';

const PromptsPage: React.FC = () => {
  const { designPrompts, trends, events, setDesignPrompts } = useAppStore();
  const [selectedProductType, setSelectedProductType] = useState<string>('t-shirt');
  const [selectedSource, setSelectedSource] = useState<'trend' | 'event'>('trend');
  const [selectedSourceId, setSelectedSourceId] = useState<string>('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [showCustomPrompt, setShowCustomPrompt] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<{ [key: string]: { url: string; downloadUrl: string; source: string } }>({});
  const [isGenerating, setIsGenerating] = useState(false);

  // All available product types with icons
  const productTypes = [
    { id: 't-shirt', name: 'T-Shirt', icon: Shirt, color: 'bg-blue-500' },
    { id: 'poster', name: 'Poster', icon: Image, color: 'bg-red-500' },
    { id: 'pillow', name: 'Pillow', icon: Bed, color: 'bg-purple-500' },
    { id: 'mug', name: 'Mug', icon: Coffee, color: 'bg-yellow-500' },
    { id: 'hat', name: 'Hat', icon: Crown, color: 'bg-green-500' },
    { id: 'sticker', name: 'Sticker', icon: Tag, color: 'bg-pink-500' },
    { id: 'magnet', name: 'Magnet', icon: Magnet, color: 'bg-indigo-500' },
    { id: 'phone-case', name: 'Phone Case', icon: Smartphone, color: 'bg-teal-500' },
    { id: 'tote-bag', name: 'Tote Bag', icon: ShoppingBag, color: 'bg-orange-500' },
    { id: 'notebook', name: 'Notebook', icon: BookOpen, color: 'bg-gray-500' },
    { id: 'keychain', name: 'Keychain', icon: Key, color: 'bg-cyan-500' },
    { id: 'wall-art', name: 'Wall Art', icon: Palette, color: 'bg-rose-500' },
    { id: 'calendar', name: 'Calendar', icon: Calendar, color: 'bg-emerald-500' },
    { id: 'bookmark', name: 'Bookmark', icon: Bookmark, color: 'bg-amber-500' },
    { id: 'coaster', name: 'Coaster', icon: CircleDot, color: 'bg-slate-500' },
  ];

  const generatePrompt = async () => {
    if (!selectedSourceId) return;

    let source: Trend | Event | undefined;
    if (selectedSource === 'trend') {
      source = trends.find(t => t.id === selectedSourceId);
    } else {
      source = events.find(e => e.id === selectedSourceId);
    }

    if (!source) return;

    const prompt = generateDesignPrompt(source, selectedProductType);
    
    const newPrompt: DesignPrompt = {
      id: `prompt_${Date.now()}_${Math.random()}`,
      productType: selectedProductType as any,
      prompt,
      sourceTrendId: selectedSource === 'trend' ? selectedSourceId : undefined,
      sourceEventId: selectedSource === 'event' ? selectedSourceId : undefined,
      createdAt: new Date(),
      isUsed: false,
    };
    
    setDesignPrompts([...designPrompts, newPrompt]);
    
    // Generate image using Google Studio AI (Primary) with fallbacks
    setIsGenerating(true);
    try {
      console.log('🚀 Starting Google Studio AI image generation...');
      const imageResult = await apiService.generateDesignImage(prompt, selectedProductType);
      if (imageResult) {
        setGeneratedImages(prev => ({
          ...prev,
          [newPrompt.id]: imageResult
        }));
        console.log('✅ Image generated successfully:', imageResult.source);
      } else {
        console.log('⚠️ No image generated, using fallback');
      }
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setIsGenerating(false);
    }

    setSelectedSourceId('');
    setCustomPrompt('');
  };

  const generateDesignPrompt = (source: Trend | Event, productType: string): string => {
    const basePrompt = `Create a ${productType} design featuring: ${source.title}`;
    
    if ('category' in source) {
      // Trend - Enhanced prompt for better AI generation
      return `${basePrompt} - Trending ${source.category} topic from ${source.country}. 
      Include modern design elements, trending visual styles, and tags: ${source.tags.join(', ')}. 
      Style: Contemporary, eye-catching, perfect for ${productType} merchandise. 
      Make it visually striking and commercially appealing.`;
    } else {
      // Event - Enhanced prompt for better AI generation
      return `${basePrompt} - ${source.type} event in ${source.country}. 
      Include celebratory elements, cultural significance, and visual appeal. 
      Style: Engaging, festive, perfect for ${productType} merchandise. 
      Make it memorable and commercially successful.`;
    }
  };

  const handleCustomPrompt = async () => {
    if (!customPrompt.trim()) return;

    const newCustomPrompt: DesignPrompt = {
      id: `prompt_${Date.now()}_${Math.random()}`,
      productType: selectedProductType as any,
      prompt: customPrompt,
      createdAt: new Date(),
      isUsed: false,
    };
    
    setDesignPrompts([...designPrompts, newCustomPrompt]);
    
    // Generate image for custom prompt
    setIsGenerating(true);
    try {
      const imageResult = await apiService.generateDesignImage(customPrompt, selectedProductType);
      if (imageResult) {
        setGeneratedImages(prev => ({
          ...prev,
          [newCustomPrompt.id]: imageResult
        }));
      }
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setIsGenerating(false);
    }

    setCustomPrompt('');
    setShowCustomPrompt(false);
  };

  const regenerateImage = async (promptId: string, prompt: string, productType: string) => {
    setIsGenerating(true);
    try {
      const imageResult = await apiService.generateDesignImage(prompt, productType);
      if (imageResult) {
        setGeneratedImages(prev => ({
          ...prev,
          [promptId]: imageResult
        }));
      }
    } catch (error) {
      console.error('Error regenerating image:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = async (imageUrl: string, filename: string) => {
    try {
      await apiService.downloadDesignImage(imageUrl, filename);
    } catch (error) {
      console.error('Error downloading image:', error);
    }
  };

  const getProductIcon = (productType: string) => {
    const product = productTypes.find(p => p.id === productType);
    if (product) {
      const IconComponent = product.icon;
      return <IconComponent className="w-5 h-5" />;
    }
    return <Shirt className="w-5 h-5" />;
  };

  const getProductColor = (productType: string) => {
    const product = productTypes.find(p => p.id === productType);
    return product?.color || 'bg-blue-500';
  };

  const getEnhancedPrompt = (sourceTitle: string, productType: string, source: Trend | Event) => {
    const basePrompt = `Create a ${productType} design featuring: ${sourceTitle}`;
    
    if ('category' in source) {
      // Trend - Enhanced prompt for better AI generation
      return `${basePrompt} - Trending ${source.category} topic from ${source.country}. 
      Include modern design elements, trending visual styles, and tags: ${source.tags.join(', ')}. 
      Style: Contemporary, eye-catching, perfect for ${productType} merchandise. 
      Make it visually striking and commercially appealing.`;
    } else {
      // Event - Enhanced prompt for better AI generation
      return `${basePrompt} - ${source.type} event in ${source.country}. 
      Include celebratory elements, cultural significance, and visual appeal. 
      Style: Engaging, festive, perfect for ${productType} merchandise. 
      Make it memorable and commercially successful.`;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Design Prompt Generator</h1>
        <p className="text-gray-600">Generate copyright-safe design prompts for merchandise based on trending topics and events</p>
      </div>

      {/* Product Type Selection */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Select Product Type</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {productTypes.map((product) => (
            <button
              key={product.id}
              onClick={() => setSelectedProductType(product.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedProductType === product.id
                  ? `${product.color} border-${product.color.replace('bg-', '')} text-white`
                  : 'bg-white border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className="flex flex-col items-center space-y-2">
                <product.icon className="w-8 h-8" />
                <span className="text-sm font-medium">{product.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Source Selection */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Select Source</h2>
        <div className="flex space-x-4 mb-4">
          <button
            onClick={() => setSelectedSource('trend')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedSource === 'trend'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Trending Topics
          </button>
          <button
            onClick={() => setSelectedSource('event')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedSource === 'event'
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Events
          </button>
        </div>

        <select
          value={selectedSourceId}
          onChange={(e) => setSelectedSourceId(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Select a {selectedSource === 'trend' ? 'trending topic' : 'event'}</option>
          {selectedSource === 'trend'
            ? trends.map((trend) => (
                <option key={trend.id} value={trend.id}>
                  {trend.title} - {trend.country}
                </option>
              ))
            : events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.title} - {event.country}
                </option>
              ))}
        </select>
      </div>

      {/* Generate Button */}
      <div className="mb-8">
        <div className="text-center mb-4">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">ONLY Google Studio AI - No Other APIs</span>
          </div>
        </div>
        <button
          onClick={generatePrompt}
          disabled={!selectedSourceId || isGenerating}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>Google Studio AI is Processing...</span>
            </>
          ) : (
            <>
              <Image className="w-5 h-5" />
              <span>Generate with Google Studio AI ONLY</span>
            </>
          )}
        </button>
      </div>

      {/* Enhanced Prompt Display */}
      {selectedSourceId && (
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">🎯 Google Studio AI Enhanced Prompt Preview</h3>
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <p className="text-gray-700 text-sm leading-relaxed">
              {(() => {
                const source = trends.find(t => t.id === selectedSourceId) || events.find(e => e.id === selectedSourceId);
                if (!source) return 'Select a source to see enhanced prompt...';
                
                return getEnhancedPrompt(source.title, selectedProductType, source);
              })()}
            </p>
          </div>
          <div className="mt-3 text-xs text-blue-600">
            💡 This enhanced prompt will be processed by Google Studio AI ONLY for both prompt enhancement and image generation
          </div>
        </div>
      )}

      {/* Custom Prompt */}
      <div className="mb-8">
        <button
          onClick={() => setShowCustomPrompt(!showCustomPrompt)}
          className="text-blue-500 hover:text-blue-600 font-medium"
        >
          {showCustomPrompt ? 'Hide' : 'Add'} Custom Prompt
        </button>
        
        {showCustomPrompt && (
          <div className="mt-4 p-4 border border-gray-200 rounded-lg">
            <textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Enter your custom design prompt..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-3"
              rows={3}
            />
            <button
              onClick={handleCustomPrompt}
              disabled={!customPrompt.trim() || isGenerating}
              className="bg-green-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Image className="w-4 h-4" />
                  <span>Add Custom Prompt & Generate Image</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Generated Prompts with Images */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Generated Prompts & Images</h2>
        <div className="space-y-6">
          {designPrompts.map((prompt) => {
            const generatedImage = generatedImages[prompt.id];
            
            return (
              <div
                key={prompt.id}
                className={`p-6 border rounded-lg ${
                  prompt.isUsed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${getProductColor(prompt.productType)} text-white`}>
                      {getProductIcon(prompt.productType)}
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                        {prompt.productType.replace('-', ' ')}
                      </span>
                      {prompt.isUsed && (
                        <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          Used
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {generatedImage && (
                      <button
                        onClick={() => downloadImage(generatedImage.downloadUrl, `${prompt.productType}_design_${prompt.id}.jpg`)}
                        className="px-3 py-1 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-1"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                    )}
                    <button
                      onClick={() => regenerateImage(prompt.id, prompt.prompt, prompt.productType)}
                      disabled={isGenerating}
                      className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-1"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Regenerate</span>
                    </button>
                  </div>
                </div>
                
                <p className="text-gray-800 mb-4">{prompt.prompt}</p>
                
                {/* Generated Image Display */}
                {generatedImage ? (
                  <div className="mb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm text-gray-600">Generated Image ({generatedImage.source}):</span>
                    </div>
                    <div className="relative group">
                      <img
                        src={generatedImage.url}
                        alt={`Design for ${prompt.productType}`}
                        className="w-full max-w-md h-auto rounded-lg border border-gray-200 shadow-sm"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg flex items-center justify-center">
                        <button
                          onClick={() => downloadImage(generatedImage.downloadUrl, `${prompt.productType}_design_${prompt.id}.jpg`)}
                          className="opacity-0 group-hover:opacity-100 bg-white text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-all duration-200 flex items-center space-x-2"
                        >
                          <Download className="w-5 h-5" />
                          <span>Download High Quality</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mb-4 p-4 bg-gray-100 rounded-lg text-center">
                    <Image className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                    <p className="text-gray-600">No image generated yet</p>
                    <button
                      onClick={() => regenerateImage(prompt.id, prompt.prompt, prompt.productType)}
                      disabled={isGenerating}
                      className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 transition-colors"
                    >
                      Generate Image
                    </button>
                  </div>
                )}
                
                <div className="text-sm text-gray-500">
                  Created: {prompt.createdAt.toLocaleDateString()}
                  {prompt.usedAt && (
                    <span className="ml-4">
                      Used: {prompt.usedAt.toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
          
          {designPrompts.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Shirt className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p>No design prompts generated yet.</p>
              <p className="text-sm">Select a product type and source to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PromptsPage;
