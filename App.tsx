
import React from 'react';
import SectionTitle from './components/SectionTitle';
import SocialButton from './components/SocialButton';
import FadeInSection from './components/FadeInSection';

// SVG icons are no longer used for SocialButton, but paths are kept if needed in the future.
const NOTE_ICON_PATH = "M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3ZM15 7H9V9H15V7ZM15 11H9V13H15V11ZM15 15H9V17H15V15Z";
const THREADS_ICON_PATH = "M21 16V4C21 3.44772 20.5523 3 20 3H4C3.44772 3 3 3.44772 3 4V16C3 16.5523 3.44772 17 4 17H6L10 21L14 17H20C20.5523 17 21 16.5523 21 16ZM5 5H19V15H14.5L12 17.5L9.5 15H5V5Z";

const App: React.FC = () => {
  return (
    <div className="min-h-screen text-gray-800 bg-gradient-to-br from-pink-100 via-purple-100 to-fuchsia-100">
      {/* Header with smooth scroll navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 py-4 px-6 bg-white bg-opacity-70 backdrop-blur-sm shadow-md">
        <nav className="max-w-4xl mx-auto flex justify-center space-x-4 sm:space-x-8 text-sm sm:text-lg">
          <a href="#hero" className="text-fuchsia-700 hover:text-fuchsia-500 transition-colors duration-200">ホーム</a>
          <a href="#about" className="text-gray-700 hover:text-fuchsia-600 transition-colors duration-200">私について</a>
          <a href="#works" className="text-gray-700 hover:text-fuchsia-600 transition-colors duration-200">お仕事</a>
          <a href="#hobby" className="text-gray-700 hover:text-fuchsia-600 transition-colors duration-200">好きなこと</a>
          <a href="#links" className="text-gray-700 hover:text-fuchsia-600 transition-colors duration-200">リンク集</a>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
        {/* ① ファーストビュー (Hero Section) */}
        <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center pt-24 pb-12">
          <FadeInSection>
            <p className="text-lg sm:text-xl text-fuchsia-600 font-light mb-4 flex items-center justify-center">
              Webで、あなたの「好き」をデザインするお手伝い。
            </p>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight text-shadow-glow">
              初めまして！<br className="sm:hidden" />Webデザイナー <span className="text-fuchsia-600">Akari</span>です
            </h1>
            <p className="text-2xl sm:text-3xl font-light text-gray-700 mb-10">
              あなたの想いを、デザインの魔法でWebの世界へ。
            </p>
          </FadeInSection>

          <FadeInSection delay={200}>
            <div className="flex space-x-6 mt-8">
              <SocialButton
                href="https://note.com/note_akari0202"
                label="AkariのNote"
                text="Note"
              />
              <SocialButton
                href="https://www.threads.com/@akari.note5416"
                label="AkariのThreads"
                text="Threads"
              />
            </div>
          </FadeInSection>
        </section>

        {/* ② About (自己紹介) */}
        <section id="about" className="py-20">
          <FadeInSection>
            <SectionTitle title="私について" subtitle="Akariの物語" />
            <div className="text-center text-lg sm:text-xl leading-relaxed space-y-6 text-gray-700">
              <p>
                WebデザイナーのAkariです！Webを通じて、お客様の夢や情熱を形にするお手伝いをしています。
              </p>
              <p>
                「可愛い！」「素敵！」と心ときめくデザインを大切にしながら、使いやすさや伝わりやすさにもこだわっています。
                あなたの想いがWebでキラキラ輝く瞬間を一緒に作りたいんです。
              </p>
              <p>
                新しいトレンドや技術にもアンテナを張り、日々ワクワクしながらデザインと向き合っています。
                Webって本当に楽しい！そんな気持ちをデザインに乗せてお届けします。
              </p>
              <p className="text-fuchsia-600 font-semibold pt-4">
                "デザインで、みんなの心をハッピーに！" - それが私のWebデザイナーとしての願いです。
              </p>
            </div>
          </FadeInSection>
        </section>

        {/* ③ Works (お仕事内容) */}
        <section id="works" className="py-20 bg-fuchsia-50 rounded-2xl shadow-xl p-8">
          <FadeInSection>
            <SectionTitle title="お仕事" subtitle="得意なこと" />
            <div className="grid md:grid-cols-3 gap-8 text-center text-lg sm:text-xl">
              <div className="p-6 bg-white rounded-xl shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h3 className="text-2xl font-bold text-fuchsia-700 mb-3">ホームページ制作</h3>
                <p className="text-gray-700">
                  あなたの魅力を最大限に引き出す、可愛くて機能的なホームページを制作します。初めての方も安心してお任せください！
                </p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h3 className="text-2xl font-bold text-fuchsia-700 mb-3">LPデザイン</h3>
                <p className="text-gray-700">
                  お客様の心をぎゅっと掴む、購買につながるランディングページをデザイン。一目惚れされるようなページで、効果を最大化します。
                </p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h3 className="text-2xl font-bold text-fuchsia-700 mb-3">Webサイト構築</h3>
                <p className="text-gray-700">
                  デザインから動きのある実装まで、トータルでWebサイトを構築します。運用も楽ちんな、素敵なサイトをお届けします。
                </p>
              </div>
            </div>
          </FadeInSection>
        </section>

        {/* ④ Hobby (好きなこと紹介) */}
        <section id="hobby" className="py-20">
          <FadeInSection>
            <SectionTitle title="好きなこと" subtitle="コーヒーと気ままな買い物" />
            <div className="grid md:grid-cols-2 gap-8 text-center text-lg sm:text-xl">
              <div className="p-6 bg-white rounded-xl shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h3 className="text-2xl font-bold text-fuchsia-700 mb-3">コーヒータイム</h3>
                <p className="text-gray-700">
                  朝の目覚めや、作業の合間に飲む温かいコーヒーが大好きなんです。香りに癒されながら、ホッと一息つく時間が、新しいアイデアの源になっています。
                </p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h3 className="text-2xl font-bold text-fuchsia-700 mb-3">気ままなお買い物</h3>
                <p className="text-gray-700">
                  「これ、可愛い！」「便利そう！」と思ったら、つい買っちゃうんです(笑) 便利グッズや最新ガジェットに囲まれると、毎日がもっと楽しくなりますよね！
                </p>
              </div>
            </div>
          </FadeInSection>
        </section>

        {/* ⑤ Links */}
        <section id="links" className="py-20 bg-fuchsia-50 rounded-2xl shadow-xl p-8">
          <FadeInSection>
            <SectionTitle title="リンク集" subtitle="私とつながろう" />
            <div className="flex justify-center space-x-8">
              <SocialButton
                href="https://note.com/note_akari0202"
                label="AkariのNote"
                text="Note"
              />
              <SocialButton
                href="https://www.threads.com/@akari.note5416"
                label="AkariのThreads"
                text="Threads"
              />
            </div>
          </FadeInSection>
        </section>

        {/* ⑥ HP作成依頼は Threadsからメッセージ送ってね バナーリンク */}
        <section className="py-20 text-center">
          <FadeInSection>
            <a
              href="https://www.threads.com/@akari.note5416"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-pink-500 text-white text-xl sm:text-2xl font-bold py-6 px-10 rounded-full shadow-lg
                         hover:bg-pink-400 transition-all duration-300 transform hover:scale-105
                         tracking-wide animate-pulse-slight"
            >
              こんな感じのHP作成依頼はThreadsからメッセージを送ってください♡
            </a>
          </FadeInSection>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Akari. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;