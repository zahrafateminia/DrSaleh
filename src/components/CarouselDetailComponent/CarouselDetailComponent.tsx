"use client";
import  { useEffect } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

export default function CarouselDetailComponent(props: any): JSX.Element {
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
  });

  // const defaultImage = "/evtop_logo.png";

  // const handleImageError = (
  //   event: React.SyntheticEvent<HTMLImageElement, Event>
  // ) => {
  //   event.currentTarget.src = defaultImage;
  // };

  // Function to reinitialize the slider when images state changes
  // Function to reinitialize the slider when images state changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (instanceRef.current) {
        instanceRef.current.update();
      }
    }, 2000);

    // Cleanup timeout on component unmount or when images change
    return () => clearTimeout(timeoutId);
  }, [props.images]);

  return (
    <>
        {/* <Link href={'/estates/d/[slug]/images'} as={`/estates/d/${props.slug}/images`}  > */}
        <div ref={sliderRef} className="keen-slider keen-main" >
        {/* bg-transparent header-carousel owl-carousel owl-loaded owl-drag */}
          {/* {props.images?.map((item ,index) => (
            

                <div ref={sliderRef} className="keen-slider keen-main-full" >
                    {props.images?.map((item: any, index: any) => (
                        <div key={index} className="keen-slider__slide">
                            <img src={baseURL+item.path??""} alt={'image'} width={0} height={0} layout="fill" objectFit="contain" onError={handleImageError}
                                   style={{width: '100%', height: '100%',borderRadius:'8px'}}/>
                        </div>
                    ))}
                </div>

          ))} */}
        </div>
     
    </>
  );
}
