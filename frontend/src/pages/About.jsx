import React from 'react';

const links = [
  { label: '🌐 Github', href: 'https://github.com/gawaliabhijeet-cell', primary: true },

  { label: '📸 Instagram', href: 'https://www.instagram.com/abhijeet_gawali_33/' },
  { label: '💼 LinkedIn', href: 'https://www.linkedin.com/in/abhijeet-gawali/' },
  { label: '✖️ X (Twitter)', href: 'https://x.com/theshivanshvasu' },
  { label: '💬 Discord', href: 'https://discord.com/channels/@me' },
  { label: '🔗 Leetcode', href: 'https://leetcode.com/u/AbhijeetGawali/' },
];

const About = () => {
  return (
    <div className="px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg sm:p-10">
        <img
          src="https://avatars.githubusercontent.com/u/262141904?v=4"
          alt="@gawaliabhijeet-cell"
          className="mx-auto mb-5 h-44 w-44 rounded-full border-4 border-gold object-cover shadow-lg"
        />


        <h2 className="mb-2 text-4xl font-bold text-navy">About Me</h2>
        <h3 className="mb-4 text-xl font-semibold text-navy/80">
          Abhijeet Gawali 
        </h3>

        <p className="mx-auto mb-8 max-w-xl text-lg leading-8 text-muted">
          <strong className="text-navy">Join the community and grow together!</strong>{' '}
          Welcome to my platform where we build, deploy, and scale highly engineered systems.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {links.map(({ label, href, primary }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={
                primary
                  ? 'rounded-lg bg-gold px-5 py-2.5 font-semibold text-navy transition hover:brightness-95'
                  : 'rounded-lg border border-slate-200 bg-white px-5 py-2.5 font-medium text-navy transition hover:bg-navy hover:text-white'
              }
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
