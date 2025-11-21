import HeroSection from "@/components/hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { featuresData, howItWorksData, statsData } from "@/data/landing";
import { Butcherman } from "next/font/google";
import Image from "next/image";

export default function Home() {
  return (
    <div className=" mt-40">
      <HeroSection/>


      {/* Stats Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statsData.map((stats, index)=>(
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {stats.value}
                </div>
                <div className="text-gray-600">
                  {stats.label}
                </div> 
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature section */}
      <section className="py-20 bg-purple-50">
        <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-black mb-12 text-center">
          EveryThing you need to manage your finances
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index)=>(
            <Card key={index} className='py-6'>
              <CardContent>
                {feature.icon}
                <h3 className="text-2xl text-blue-600"> {feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        </div>
      </section>
      
      {/* Working section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-black mb-16 text-center">
            How it works 
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorksData.map((data, index) => (
              <div key={index} className="text-center">
                <div className="item-center justify-center mx-auto mb-6 flex">
                  {data.icon}
                </div>
                <h3  className="text-2xl text-blue-600 text-center">{data.title}</h3>
                <p className="text-gray-600">{data.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
