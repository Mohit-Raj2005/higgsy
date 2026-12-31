import { Video } from "../video"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel"
export function LandingPage(){
    return <div className="min-w-screen min-h-screen bg-orange">
        <Carousel opts={{
            align:"start"
        }} className="w-full ml-15" >

            <CarouselContent className="-ml-1">
                <CarouselItem className="basis-1/3">
                    <Video url= "https://static-public-media.higgsfield.ai/cards/38e411c0-332c-4486-9e51-28ce4bcdffa3.mp4" title={"Create Ads"}/>
                </CarouselItem>
                <CarouselItem className="basis-1/3">
                    <Video url= "https://static-public-media.higgsfield.ai/cards/38e411c0-332c-4486-9e51-28ce4bcdffa3.mp4" title={"Create Anime"}/>
                </CarouselItem>
                <CarouselItem className="basis-1/3">
                    <Video url= "https://static-public-media.higgsfield.ai/cards/38e411c0-332c-4486-9e51-28ce4bcdffa3.mp4" title={"Create Cartoons"}/>
                </CarouselItem>
                <CarouselItem className="basis-1/3">
                    <Video url= "https://static-public-media.higgsfield.ai/cards/38e411c0-332c-4486-9e51-28ce4bcdffa3.mp4" title={"Create Comics"}/>
                </CarouselItem >
                <CarouselItem className="basis-1/3">
                    <Video url= "https://static-public-media.higgsfield.ai/cards/38e411c0-332c-4486-9e51-28ce4bcdffa3.mp4" title={"Create Comics"}/>
                </CarouselItem>
            </CarouselContent>
        <CarouselNext/>
        <CarouselPrevious/>
        </Carousel>
    </div>
}