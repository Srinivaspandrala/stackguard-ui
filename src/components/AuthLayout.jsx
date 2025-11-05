import React from 'react';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen bg-white p-8 gap-8 justify-center">
      <div className="w-[1400px] bg-gray-300 rounded-xl" />
      <div className="w-[800px] flex flex-col justify-center items-center">
        <div className="max-w-md w-full px-6">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6 space-x-2">
  <img
    src="https://res.cloudinary.com/damoxc2du/image/upload/v1762269338/Group_1171276195_rpjona.png"
    alt="Stackguard logo"
    className="h-8 w-auto"
  />
  <span className="text-2xl font-semibold text-gray-900 tracking-tight">
    Stackguard
  </span>
</div>

            <h1
  className="text-[25px] font-medium text-black leading-[100%] text-center mt-4"
  style={{ fontFamily: 'Poppins, sans-serif' }}
>
  {title}
</h1>
<p
  className="text-[14px] font-medium text-black leading-[100%] text-center mt-2 p-2 "
  style={{ fontFamily: 'Poppins, sans-serif' }}
>
  {subtitle}
</p>

          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
