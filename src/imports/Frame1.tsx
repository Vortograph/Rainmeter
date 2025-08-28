import imgFrame1 from "figma:asset/8d99d7ae9f077f3bb263603bf121063f02d9d0b2.png";

function Frame2() {
  return (
    <div className="content-stretch flex flex-col font-['OPPOSans:Regular',_sans-serif] gap-5 items-center justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-nowrap text-white">
      <div className="relative shrink-0">
        <p className="leading-[normal] text-nowrap whitespace-pre">27 AUGUST, 2025.</p>
      </div>
      <div className="relative shrink-0">
        <p className="leading-[normal] text-nowrap whitespace-pre">{`- 11:06 PM- `}</p>
      </div>
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="bg-center bg-cover bg-no-repeat relative size-full" style={{ backgroundImage: `url('${imgFrame1}')` }}>
      <div className="flex flex-col items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-center p-[200px] relative size-full">
          <div className="font-['Anurati:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[72px] text-nowrap text-white tracking-[36px]">
            <p className="leading-[normal] whitespace-pre">FRIDAY</p>
          </div>
          <Frame2 />
        </div>
      </div>
    </div>
  );
}