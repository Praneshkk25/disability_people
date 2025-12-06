'use client';

import { useState } from 'react';
import { Eye, ArrowLeft, Type, Sun, Moon, Monitor } from 'lucide-react';
import Link from 'next/link';

import { useTranslation } from 'react-i18next';

export default function VisualSupport() {
    const { t } = useTranslation();
    const [fontSize, setFontSize] = useState(100);
    const [contrast, setContrast] = useState('normal');

    return (
        <div className={`min-h-screen transition-colors duration-300 ${contrast === 'high' ? 'bg-black text-yellow-400' : 'bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white'
            }`}>
            {/* Header */}
            <header className={`shadow-sm sticky top-0 z-10 ${contrast === 'high' ? 'bg-gray-900 border-b border-yellow-400' : 'bg-white dark:bg-gray-800'
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/" className={`flex items-center transition-colors ${contrast === 'high' ? 'text-yellow-400 hover:text-yellow-200' : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                        }`}>
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        {t('back_home')}
                    </Link>
                    <h1 className="text-xl font-bold">{t('visual_support_title')}</h1>
                    <div className="w-24"></div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Visual Tools Demo */}
                    <div className={`rounded-2xl shadow-xl p-8 flex flex-col justify-center min-h-[400px] ${contrast === 'high' ? 'bg-gray-900 border-2 border-yellow-400' : 'bg-white dark:bg-gray-800'
                        }`}>
                        <div className="space-y-6">
                            <h2 className="font-bold mb-4" style={{ fontSize: `${1.5 * (fontSize / 100)}rem` }}>
                                Adjustable Reading Experience
                            </h2>
                            <p className="leading-relaxed" style={{ fontSize: `${1 * (fontSize / 100)}rem` }}>
                                Visual impairments can make standard text difficult to read. Our tools allow users to customize their viewing experience by adjusting font sizes, contrast ratios, and color schemes to suit their specific needs.
                            </p>
                            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
                                <p className="font-medium" style={{ fontSize: `${0.875 * (fontSize / 100)}rem` }}>
                                    Sample Text: The quick brown fox jumps over the lazy dog.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="space-y-6">
                        {/* Font Size Control */}
                        <div className={`rounded-2xl shadow-lg p-6 ${contrast === 'high' ? 'bg-gray-900 border border-yellow-400' : 'bg-white dark:bg-gray-800'
                            }`}>
                            <h3 className="text-lg font-semibold flex items-center mb-4">
                                <Type className="w-5 h-5 mr-2" />
                                Text Size
                            </h3>
                            <div className="flex items-center gap-4">
                                <span className="text-sm">A</span>
                                <input
                                    type="range"
                                    min="100"
                                    max="200"
                                    step="10"
                                    value={fontSize}
                                    onChange={(e) => setFontSize(parseInt(e.target.value))}
                                    className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                                <span className="text-xl font-bold">A</span>
                            </div>
                            <p className="text-right mt-2 text-sm opacity-70">{fontSize}%</p>
                        </div>

                        {/* Contrast Control */}
                        <div className={`rounded-2xl shadow-lg p-6 ${contrast === 'high' ? 'bg-gray-900 border border-yellow-400' : 'bg-white dark:bg-gray-800'
                            }`}>
                            <h3 className="text-lg font-semibold flex items-center mb-4">
                                <Monitor className="w-5 h-5 mr-2" />
                                Display Mode
                            </h3>
                            <div className="grid grid-cols-3 gap-4">
                                <button
                                    onClick={() => setContrast('normal')}
                                    className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${contrast === 'normal'
                                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600'
                                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                                        }`}
                                >
                                    <Sun className="w-6 h-6" />
                                    <span className="text-sm">Normal</span>
                                </button>
                                <button
                                    onClick={() => setContrast('high')}
                                    className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${contrast === 'high'
                                        ? 'border-yellow-400 bg-gray-900 text-yellow-400'
                                        : 'border-gray-200 dark:border-gray-700 hover:border-yellow-400'
                                        }`}
                                >
                                    <Eye className="w-6 h-6" />
                                    <span className="text-sm">High Contrast</span>
                                </button>
                                <button
                                    onClick={() => setContrast('dark')}
                                    className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${contrast === 'dark'
                                        ? 'border-purple-500 bg-gray-900 text-purple-400'
                                        : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                                        }`}
                                >
                                    <Moon className="w-6 h-6" />
                                    <span className="text-sm">Dark Mode</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
