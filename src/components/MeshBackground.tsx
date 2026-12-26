import { motion } from 'framer-motion';

export function MeshBackground({ variant = 'default' }: { variant?: 'default' | 'subtle' }) {
  const opacity = variant === 'subtle' ? 0.4 : 0.7;
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-indigo-50 dark:from-[#07060d] dark:via-[#0c0a18] dark:to-[#100a22]" />
      <motion.div
        className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full blur-3xl animate-blob"
        style={{ background: `radial-gradient(circle, rgba(99,102,241,${opacity}) 0%, transparent 70%)` }}
      />
      <motion.div
        className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full blur-3xl animate-blob animation-delay-2000"
        style={{ background: `radial-gradient(circle, rgba(168,85,247,${opacity}) 0%, transparent 70%)` }}
      />
      <motion.div
        className="absolute -bottom-40 left-1/4 h-[30rem] w-[30rem] rounded-full blur-3xl animate-blob animation-delay-4000"
        style={{ background: `radial-gradient(circle, rgba(56,189,248,${opacity * 0.7}) 0%, transparent 70%)` }}
      />
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)`,
          backgroundSize: '56px 56px',
        }}
      />
    </div>
  );
}
