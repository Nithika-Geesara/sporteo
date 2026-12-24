import { Link } from 'react-router-dom';
import badmintonPlayerImg from '../../assets/figma/badminton-player.png';
import cricketBatsmanImg from '../../assets/figma/cricket-batsman.png';
import soccerPlayerImg from '../../assets/figma/soccer-player.png';
import { StatusBadge } from './StatusBadge';

export function HeroSection() {
  return (
    <section
      id="home"
      className="mx-auto flex w-full max-w-[1280px] flex-col items-start gap-10 px-6 pt-12 min-[961px]:flex-row min-[961px]:justify-between min-[961px]:gap-6 min-[961px]:pt-[72px] xl:justify-start xl:gap-0 xl:pl-[86px] xl:pr-[38px] xl:pt-[122px]"
    >
      <div className="w-full min-[961px]:flex-[1_1_460px] xl:w-[554px] xl:flex-none">
        <div className="flex flex-wrap items-center gap-[12px] min-[521px]:gap-[21px]">
          <StatusBadge label="● ONE ISLAND. EVERY SPORT" variant="cyan" />
          <StatusBadge label="● LIVE MATCH" variant="red" />
        </div>

        <h1 className="mt-[48px] flex flex-col">
          <span className="text-[clamp(34px,4.2vw,49px)] font-bold leading-[1.2] text-text-main xl:text-[49px] xl:leading-[59px]">
            Unifying Sri Lanka&apos;s
          </span>
          <span className="text-[clamp(36px,4.4vw,51px)] font-bold leading-[1.22] text-accent xl:text-[51px] xl:leading-[62px]">
            Sports Ecosystem.
          </span>
        </h1>

        <p className="mt-[23px] text-[clamp(24px,2.8vw,32px)] font-bold leading-[1.22] text-text-main xl:text-[32px] xl:leading-[39px]">
          Train. Book. Compete.
        </p>

        <p className="mt-[23px] ml-[2px] w-full max-w-[480px] text-[17px] font-normal leading-[21px] whitespace-pre-wrap text-text-muted">
          {
            'Discover sports venues, connect with expert coaches, join sports clubs, and explore new opportunities to play, train, and grow  all through one powerful platform.'
          }
        </p>

        <div className="mt-[36px] flex flex-col items-stretch gap-[16px] min-[521px]:flex-row min-[521px]:items-center">
          <Link
            to="/access"
            className="inline-flex h-[42px] w-full min-[521px]:w-[230px] items-center justify-start rounded-[10px] bg-accent px-[20px] text-[13px] font-bold leading-normal whitespace-pre-wrap text-dark-primary transition-all hover:-translate-y-px hover:opacity-90"
          >
            {'Join Sporteo Now  →'}
          </Link>
          <Link
            to="/venues"
            className="inline-flex h-[42px] w-full min-[521px]:w-[210px] items-center justify-start rounded-[10px] bg-button-fill px-[20px] text-[13px] font-bold leading-normal whitespace-pre-wrap text-text-main transition-all hover:-translate-y-px hover:opacity-90"
          >
            {'Explore Near You  ↗'}
          </Link>
        </div>
      </div>

      <div
        className="pointer-events-none relative mx-auto aspect-[602/374.5] w-full max-w-[540px] shrink-0 min-[961px]:mx-0 min-[961px]:mt-[24px] min-[961px]:aspect-auto min-[961px]:h-[299px] min-[961px]:w-[480px] xl:mt-[53px] xl:h-[374.5px] xl:w-[602px]"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-[25.64%] h-[97.04%] w-[46.69%] xl:left-[154.37px] xl:h-[363.42px] xl:w-[281.1px]">
          <img
            src={badmintonPlayerImg}
            alt=""
            className="pointer-events-none h-full w-full object-cover"
          />
        </div>
        <div className="absolute top-[20.09%] left-0 h-[76.07%] w-[47.32%] xl:top-[75.23px] xl:h-[284.89px] xl:w-[284.89px]">
          <img
            src={cricketBatsmanImg}
            alt=""
            className="pointer-events-none h-full w-full [transform:rotate(180deg)_scaleY(-1)] object-cover"
          />
        </div>
        <div className="absolute top-[23.66%] left-[48.65%] h-[76.34%] w-[51.35%] xl:top-[88.61px] xl:left-[292.89px] xl:h-[285.88px] xl:w-[309.11px]">
          <img
            src={soccerPlayerImg}
            alt=""
            className="pointer-events-none h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
