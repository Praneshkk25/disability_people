'use client';

import { useState } from 'react';
import { Brain, ArrowLeft, Layout, Image as ImageIcon, FileText, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

import { useTranslation } from 'react-i18next';

export default function CognitiveSupport() {
    const { t } = useTranslation();
    const [simplifyMode, setSimplifyMode] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        {simplifyMode ? t('back') : t('back_home')}
                    </Link>
                    <h1 className="text-xl font-bold">{t('cognitive_title')}</h1>
                    <div className="w-24">
                        <button
                            onClick={() => setSimplifyMode(!simplifyMode)}
                            className={`text-xs px-3 py-1 rounded-full border ${simplifyMode
                                ? 'bg-green-100 text-green-700 border-green-200'
                                : 'bg-gray-100 text-gray-600 border-gray-200'
                                }`}
                        >

                            {simplifyMode ? t('mode_simple') : t('mode_standard')}
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">
                        {simplifyMode ? t('easy_to_read') : t('cognitive_accessibility')}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        {simplifyMode
                            ? t('cognitive_desc_simple')
                            : t('cognitive_desc_standard')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <Layout className="w-8 h-8 text-blue-500" />,
                            title: t('clean_layout'),
                            desc: t('clean_layout_desc'),
                            simpleDesc: t('clean_layout_simple')
                        },
                        {
                            icon: <ImageIcon className="w-8 h-8 text-green-500" />,
                            title: t('visual_cues'),
                            desc: t('visual_cues_desc'),
                            simpleDesc: t('visual_cues_simple')
                        },
                        {
                            icon: <FileText className="w-8 h-8 text-purple-500" />,
                            title: t('readable_text'),
                            desc: t('readable_text_desc'),
                            simpleDesc: t('readable_text_simple')
                        }
                    ].map((feature, index) => (
                        <motion.div
                            key={index}
                            layout
                            className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-2 ${simplifyMode ? 'border-blue-200 dark:border-blue-800' : 'border-transparent'
                                }`}
                        >
                            <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                {simplifyMode ? feature.simpleDesc : feature.desc}
                            </p>
                            {simplifyMode && (
                                <div className="mt-4 flex items-center text-green-600 text-sm font-medium">
                                    <CheckCircle className="w-4 h-4 mr-1" />
                                    {t('enabled')}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Interactive Example */}
                <div className="mt-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 text-center">
                    <h3 className="text-2xl font-bold mb-4">{t('try_focus_mode')}</h3>
                    <p className="mb-6">{t('focus_mode_desc')}</p>
                    <button
                        onClick={() => setSimplifyMode(!simplifyMode)}
                        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                        {simplifyMode ? t('turn_off_focus') : t('turn_on_focus')}
                    </button>
                </div>
            </main>
        </div>
    );
}
