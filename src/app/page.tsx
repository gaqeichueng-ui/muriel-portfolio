'use client';

import { useEffect, useState } from 'react';
import Head from 'next/head';

const videos = [
  {
    id: 1,
    bvid: 'BV1trNqzmEf8',
    title: 'AIGC 实验短片',
    description: 'AI 生成的视觉实验作品'
  },
  {
    id: 2,
    bvid: 'BV1BENvzREJz',
    title: '风格化视觉',
    description: '生成艺术与影像的融合'
  },
  {
    id: 3,
    bvid: 'BV1cVNvzFEqs',
    title: 'AI 影像创作',
    description: '探索人工智能的艺术表达'
  }
];

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <Head>
        <title>Muriel Bing | AIGC Creator</title>
        <meta name="description" content="AIGC 创作者作品集 - Muriel Bing" />
      </Head>

      <div className="bg-gradient-animated min-h-screen relative">
        {/* Floating orbs background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>

        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <span className="text-xl font-bold text-gradient">Muriel Bing</span>
            <div className="flex gap-6 text-sm text-gray-300">
              <a href="#works" className="hover:text-white transition-colors">作品</a>
              <a href="#about" className="hover:text-white transition-colors">关于</a>
              <a href="#contact" className="hover:text-white transition-colors">联系</a>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 fade-in">
              <span className="text-gradient">AIGC 创作者</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 fade-in delay-100">
              探索 AI 与艺术的边界，创造未来的视觉语言
            </p>
            <div className="flex gap-4 justify-center fade-in delay-200">
              <a href="#works" className="btn-glow">
                查看作品
              </a>
              <button className="glass px-6 py-3 rounded-xl text-white hover:bg-white/10 transition-colors">
                了解更多
              </button>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
              <div className="w-1 h-3 bg-white/50 rounded-full animate-bounce" />
            </div>
          </div>
        </section>

        {/* Works Section */}
        <section id="works" className="relative py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 fade-in">
              <span className="text-gradient">作品展示</span>
            </h2>
            <p className="text-gray-400 text-center mb-12 fade-in delay-100">
              探索 AI 生成的各种视觉作品
            </p>

            <div className="video-grid">
              {videos.map((video, index) => (
                <div 
                  key={video.id} 
                  className="glass-card p-4 fade-in"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <div className="video-container mb-4">
                    <iframe 
                      src={`https://player.bilibili.com/player.html?bvid=${video.bvid}&page=1&autoplay=0`}
                      className="w-full h-full"
                      frameBorder="no"
                      allowFullScreen
                      title={video.title}
                    />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{video.title}</h3>
                  <p className="text-gray-400 text-sm">{video.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="relative py-20 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 fade-in">
              <span className="text-gradient">关于我</span>
            </h2>
            <div className="glass-card p-8 fade-in delay-100">
              <p className="text-lg text-gray-300 leading-relaxed">
                我是 Muriel Bing，专注于 AIGC（AI 生成内容）创作。探索如何将人工智能
                与艺术表达结合，创造独特的视觉体验。从图像到视频，从概念到成品，
                不断突破创意的边界。
              </p>
              <div className="mt-6 flex gap-4 justify-center flex-wrap">
                <span className="glass px-4 py-2 rounded-lg text-sm">Midjourney</span>
                <span className="glass px-4 py-2 rounded-lg text-sm">Runway</span>
                <span className="glass px-4 py-2 rounded-lg text-sm">Kling</span>
                <span className="glass px-4 py-2 rounded-lg text-sm">Sora</span>
                <span className="glass px-4 py-2 rounded-lg text-sm">Stable Video</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="relative py-20 px-6 pb-32">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 fade-in">
              <span className="text-gradient">联系我</span>
            </h2>
            <p className="text-gray-400 mb-8 fade-in delay-100">
              有合作意向或想交流 AIGC 创作？
            </p>
            <a 
              href="mailto:hello@murielbing.com" 
              className="btn-glow inline-block fade-in delay-200"
            >
              发送邮件
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative py-8 px-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-gray-500 text-sm">
            <span>© 2026 Muriel Bing</span>
            <span>AIGC Creator</span>
          </div>
        </footer>
      </div>
    </>
  );
}