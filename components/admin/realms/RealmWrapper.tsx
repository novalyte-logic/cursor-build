import React from 'react';

interface RealmWrapperProps {
  children: React.ReactNode;
  bg: string;
}

const RealmWrapper: React.FC<RealmWrapperProps> = ({ children, bg }) => {
  return (
    <div
      className="relative min-h-full p-10 text-white overflow-hidden"
      style={{ background: bg }}
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle,rgba(0,0,40,0.4),transparent)]"></div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

export default RealmWrapper;
