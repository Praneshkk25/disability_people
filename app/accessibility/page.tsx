'use client';

import { Accessibility, ArrowLeft, Check, Shield, Users, Globe } from 'lucide-react';
import Link from 'next/link';

import { useTranslation } from 'react-i18next';

export default function AccessibilityFirst() {
    const { t } = useTranslation();
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        {t('back_home')}
                    </Link>
                    <h1 className="text-xl font-bold">{t('accessibility_title')}</h1>
                    <div className="w-24"></div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
                        <Accessibility className="w-12 h-12 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h2 className="text-4xl font-bold mb-6">{t('built_for_everyone')}</h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        {t('accessibility_desc')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
                        <h3 className="text-2xl font-bold mb-6 flex items-center">
                            <Shield className="w-6 h-6 mr-3 text-green-500" />
                            {t('wcag_compliance')}
                        </h3>
                        <ul className="space-y-4">
                            {[
                                t('wcag_1'),
                                t('wcag_2'),
                                t('wcag_3'),
                                t('wcag_4')
                            ].map((item, i) => (
                                <li key={i} className="flex items-start">
                                    <Check className="w-5 h-5 mr-3 text-green-500 mt-1 flex-shrink-0" />
                                    <span className="text-gray-600 dark:text-gray-300">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
                        <h3 className="text-2xl font-bold mb-6 flex items-center">
                            <Users className="w-6 h-6 mr-3 text-purple-500" />
                            {t('inclusive_design')}
                        </h3>
                        <ul className="space-y-4">
                            {[
                                t('inclusive_1'),
                                t('inclusive_2'),
                                t('inclusive_3'),
                                t('inclusive_4')
                            ].map((item, i) => (
                                <li key={i} className="flex items-start">
                                    <Check className="w-5 h-5 mr-3 text-purple-500 mt-1 flex-shrink-0" />
                                    <span className="text-gray-600 dark:text-gray-300">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center">
                    <Globe className="w-16 h-16 mx-auto mb-6 text-blue-200" />
                    <h3 className="text-3xl font-bold mb-4">{t('universal_access')}</h3>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
                        {t('universal_desc')}
                    </p>
                    <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-opacity-90 transition-colors">
                        {t('learn_more')}
                    </button>
                </div>
            </main>
        </div>
    );
}
