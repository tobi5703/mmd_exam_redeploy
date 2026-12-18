import React from "react";
import EmployeeCard from "../components/employee_card";
import Foldout from "../components/foldout";

const About = () => {
    return (
        <div className="flex flex-col items-center gap-8">
            <div className="content-container flex flex-col bg-bg">
                <h1 className="header-one">Om foreningen</h1>
                <div className="flex lg:flex-row items-center gap-2 lg:justify-between flex-col">
                    <div className="w-27/45 bg-primary h-110">

                    </div>
                    <div className="w-16/45 lg:w-115 flex flex-col gap-4">
                        <p className="w-full">
                            Ordblindeforeningen er en medlemsforening, som arbejder aktivt for at hjælpe de næsten 500.000 ordblinde og deres pårørende.
                        </p>
                        <p className="w-full">
                            Foreningen skal arbejde for en generel anerkendelse af ordblindhed og udbrede kendskabet til vilkår og muligheder for mennesker med ordblindhed.
                        </p>
                    </div>
                </div>
            </div>

            <div className="content-container flex flex-col bg-bg">
                <h2 className="header-two">Foreningens formål og historie</h2>
                <div className="flex lg:flex-row items-center lg:justify-between flex-col gap-4">
                    <div className="flex flex-col w-115 gap-4" >
                        <ul className="list-disc">
                            <li>Vi Varetage interesser for mennesker med ordblindhed over for myndigheder og offentligheden.</li>
                            <li>vi Arbejder for en generel anerkendelse af ordblindhed og udbrede kendskabet til vilkår og muligheder for mennesker med ordblindhed.</li>
                        </ul>
                        <p>Ordblindeforeningen blev stiftet i 1943 og har siden arbejdet tæt sammen med bl.a. ministerier, politikere, fagpersoner, offentlige institutioner, interesseorganisationer og virksomheder.</p>
                        <p>Foreningen er landsdækkende og er delt op i lokalkredse. Medlemmerne tilbydes bl.a. Ordblindemagasinet 1 gang årligt, rådgivning om muligheder vedr. skole, uddannelse og job og tilbud om at deltage i foreningens lokale og landsdækkende arrangementer.</p>
                    </div>
                    <div className="flex flex-col w-115 gap-4">
                        <Foldout />
                        <Foldout />
                        <Foldout />
                        <Foldout />
                        <Foldout />
                    </div>
                </div>
            
            </div>

            <div className="content-container flex flex-col bg-bg gap-4">
                <h2 className="header-two">Bestyrelsen</h2>
                <div className="flex lg:flex-row flex-col lg:justify-between items-center"> 
                    <div className="w-115 gap-4 flex flex-col">
                        <p>Formandskabet består af: Anna Marie Knudsen, Morten Kornerup Frederiksen og Gitte Nielsen .</p>
                        <p>
                           Hovedbestyrelsen består udelukkende af frivillige, der er demokratisk valgt ved foreningens årsmøde.
                        </p>
                    </div>
                    <p className="w-115">
                        Har du brug for at komme i kontakt med foreningens forperson eller formandskab, er du meget velkommen til at skrive til formandskab@ordblind.org. De vil vende tilbage til dig så hurtigt som muligt. Hvis din henvendelse haster, kan du skrive til kontor@ordblind.org , så hjælper vi dig videre med det samme.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                    <EmployeeCard />
                    <EmployeeCard />
                    <EmployeeCard />
                    <EmployeeCard />
                    <EmployeeCard />
                    <EmployeeCard />
                    
                </div>
            </div>

            <div className="content-container flex flex-col bg-bg gap-4">
                <h2 className="header-two">Sekretariatet</h2>
                <div className="flex lg:flex-row flex-col lg:justify-between items-center"> 
                     <p className="w-115">
                    Sekretariatet varetager den daglige drift af foreningen. Desuden står sekretariatet for den politiske dialog, projekter, rådgivning, koordinering af aktiviteter, kommunikation, dialog med samarbejdspartnere, kredsservice, Ordblindemagasinet, regnskab med mere.    
                    </p>
                    <div className="w-115 gap-4 flex flex-col">
                        <p>Ønsker du at komme i kontakt med sekretariatet, kan du sende en mail til kontor@ordblind.org eller ringe på 36 75 10 88. Bemærk, at telefonen har åben fra mandag-tirsdag mellem kl. 10.00-15.00.</p>
                        <p>
                        Du kan også tage direkte fat i en af sekretariatets nøglepersoner, som du finder kontaktoplysninger på nedenfor.  
                        </p>
                    </div>
                   
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                    <EmployeeCard telefon="87654321"/>
                    <EmployeeCard />
                    <EmployeeCard />
                    <EmployeeCard />
                    <EmployeeCard />
                    <EmployeeCard />
                    <EmployeeCard />
                    <EmployeeCard />
                    <EmployeeCard />
                    
                    
                </div>
            </div>

            <div className="content-container bg-bg flex flex-col gap-8">
                <h2 className="header-two">Ordblindeforeningens medlemskaber i andre organisationer</h2>
                <div className="flex lg:flex-row flex-col lg:justify-between items-center">
                    <div className="flex flex-col w-115 gap-4" >
                        <h3 className="header-three">Europian Dyslexic Association</h3>
                        <p>
                            Ordblindeforeningen er en del af European Dyslexia Association (forkortet EDA), som er den europæiske ordblindesammenslutning. EDA er opstået ud fra et behov om at have en fælles definition af ordblindhed på tværs af landegrænser og er med tiden vokset til et fællesskab på tværs af lande, som giver en fælles stemme i kampen for at forbedre forholdene for mennesker med ordblindhed i hele Europa.
                        </p>
                        <p>
                            Du kan læse mere om EDA på deres engelske hjemmeside her.
                        </p>
                    </div>
                    <div className="xl:block hidden w-100 h-40 bg-primary">

                    </div>
                </div>

                <div className="flex lg:flex-row flex-col lg:justify-between items-center ">
                     <div className="xl:block hidden w-100 h-40 bg-primary">

                    </div>
                    <div className="flex flex-col w-115 gap-4" >
                        <h3 className="header-three">Danske Handicaporganisationer</h3>
                        <p>
                            Ordblindeforeningen er medlem af Danske Handicaporganisationer (DH). Danske Handicaporganisationer blev stiftet i 1934, og er det fælles talerør på handicapområdet. I dag er 35 handicaporganisationer medlem af DH.
                        </p>
                        <p>
                            Du kan læse mere om DH på linket her.
                        </p>
                        <p>
                            Hvis du ønsker at repræsentere Ordblindeforeningen i én af DHs lokalafdelinger, skal du kontakte Anna Marie Knudsen på 26 18 38 46 eller annamarie@ordblind.org. Vil du vide mere om lokalafdelingernes opgaver, så klik her.
                        </p>
                        <p>
                            Ordblindeforeningen afholder ét årligt møde for alle medlemmer, der sidder i DHs lokalafdelinger.
                        </p>
                    </div>
                   
                </div>
            </div>
        </div>
    )
}

export default About;