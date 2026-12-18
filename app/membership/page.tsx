import React from "react";
import Link from "next/link";

import Foldout from "../components/foldout";

const Membership = () => {
    return (
        <div className="flex flex-col gap-5 items-center">
            <div className="content-container bg-bg flex flex-col gap-4">
                <h1 className="header-one">
                    Bliv medlem af foreningen
                </h1>
                <div className="flex flex-row-reverse justify-between">
                    <div className="flex flex-col border-2 border-primary bg-bgDark w-100 p-5 gap-4">
                        <h2 className="header-two">
                            Meld dig ind
                        </h2>
                        <p>Klik på knappen herunder for at blive medlem. Vil du blive klogere på de forskellige medlemskaber først og medlemsfordelene, kan du finde mere information længere nede på siden.</p>
                        <div className="mt-2 mb-2">
                            <Link href="/" className="button-two">Tilmeld</Link>
                        </div>
                        <p>Brug for hjælp til at udfylde formularen? Kontakt os på tlf. 36 75 10 88 (se åbningstider under ”Kontakt”) eller skriv til kontor@ordblind.org.</p>
                        <h3 className="header-two">Allerede medlem?</h3>
                        <p>Først og fremmest tusind tak for støtten - det betyder alverden. Har du spørgsmål til dit medlemskab, kan du kontakte os på nedenstående:</p>
                        <div>
                            <p>Email: kontor@ordblind.org </p>
                            <p>Tlf.: 36 75 10 88</p>
                        </div>
                        <p>Bemærk, at telefonen kun er åben tirsdag, onsdag og torsdag mellem 10.00-15.00.</p>
                    </div>

                    <div className="flex flex-col w-105 gap-4">
                        <p>
                            Vi er et talerør for Danmarks næsten 500.000 ordblinde, og vi har brug for dig! Bliv medlem af Ordblindeforeningen Danmark og vær med til at skabe bedre vilkår for mennesker med ordblindhed.
                        </p>
                        <h2 className="header-two">
                            Derfor skal du blive medlem
                        </h2>
                        <p>
                            Rettigheder og lige forudsætninger kommer ikke af sig selv. Kun sammen kan vi få større indflydelse på samfundsdebatten, nedbryde tabuer og skabe lige muligheder for mennesker med ordblindhed.
                        </p>
                        <p>
                            Ordblindhed er et livslangt handicap, der kan komme til udtryk på forskellige måder fra person til person. Desuden kan udfordringerne hos den samme ændre sig alt efter, hvilken situation vedkommende befinder sig i. Der er derfor ikke kun en måde at løse ordblindeproblematikker på. Her er oplysning et centralt element – oplysning, som vi er sat i verden for at dele.
                        </p>
                        <p>
                            Som medlem er du med til at sikre, at mennesker med ordblindhed ikke bliver glemt, og at vi fortsat kan varetage ordblinde og deres pårørendes interesser. Der er behov for Ordblindeforeningens indsats, fordi langt fra alle får den hjælp og støtte, de har brug for – enten som følge af uvidenhed, prioritering eller mangel på ressourcer – og det er ikke i orden.
                        </p>
                    </div>

                </div>
            </div>

            <div className="content-container bg-bg flex flex-col gap-4">
                <h2 className="header-two">
                    Medlemsfordele
                </h2>
                <div className="flex flex-row justify-between">
                    <ul className="w-4/11 flex flex-col gap-4 list-disc">
                        <li>Du bliver en ambassadør for ordblindesagen og er herigennem med til at skabe positiv forandring for mennesker med ordblindhed og deres pårørende.</li>
                        <li>Du har mulighed for at blive frivillig i foreningen og stille op til bestyrelsen.</li>
                        <li>Du kan gøre brug af vores onlinebisidderordning og få individuel vejledning af fagfolk via onlinemøder.</li>
                        <li>Du får adgang til sociale og faglige aktiviteter, herunder foreningens Ordblindecamp og en lang række af workshops.</li>
                        <li>Du får adgang til et ordblindenetværk, du kan sparre med.</li>
                        <li>Du får mulighed for at deltage i foreningens og lokalkredsenes arrangementer.</li>
                        <li>Du får 10 % rabat på sprogrejser hos EF Education First. Kontakt sekretariatet på kontor@ordblind.org for at modtage rabatten.</li>
                    </ul>

                    <ul className="w-4/11 flex flex-col gap-4 list-disc">
                        <li>Du får 25 % rabat på advokatbistand hos Socialretsadvokaterne i sager vedrørende ordblindeproblematikker.</li>
                        <li>Du får 20 % rabat på SkrivSikkert, så du kan undgå tekstbegrænsing. Kontakt sekretariatet på kontor@ordblind.org for at modtage rabatkoden.</li>
                        <li>Du får 25 % rabat på hjælpemidlerne fra IntoWords fra Vitec MV. Kontakt Vitec MV og oplys dit medlemsnummer.</li>
                        <li>Du får tilsendt foreningens medlemsnyhedsbrev, der holder dig opdateret inden for ordblindeområdet, og hvad der sker i din forening.</li>
                        <li>Du får tilsendt foreningens magasin ”Ordblindemagasinet” som PDF. Det udkommer årligt i december.</li>
                    </ul>
                </div>
                <p className="w-6/11">NB. Særlige fordele kan gøre sig gældende for bestemte typer af medlemskaber. Hvis intet andet står nævnt under medlemskabet, vil ovenstående altid gøre sig gældende. Se mere i afsnittet ’’Medlemskaberne’’.</p>
            </div>

            <div className="content-container bg-bg grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="w-full flex flex-col gap-4" >
                    <h2 className="header-two">Medlemskaberne</h2>
                    <p>
                        Vi har skræddersyet vores medlemskaber, så der er et, der passer til dig og dine behov. Lige meget, hvilket et du vælger, så bidrager du til, at mennesker med ordblindhed og deres pårørende bliver hørt og set i samfundsdebatten. Jo flere vi er, jo mere kan vi udrette.
                    </p>
                    <p>
                        Er du i tvivl om, hvilket medlemskab du skal vælge? Skriv til os på kontor@ordblind.org eller ring til sekretariatet på 36 75 10 88.
                    </p>
                    <div className="flex flex-col gap-2 ">
                        <Foldout />
                        <Foldout />
                        <Foldout />
                        <Foldout />
                        <Foldout />
                    </div>
                </div>

                <div className="w-full">
                    <h2 className="header-two">Opsigelse af medlemskab</h2>
                    <p>
                        Hvis du ønsker at opsige dit medlemskab, skal du sende en mail til kontor@ordblind.org. I mailen skal du oplyse dit medlemsnummer, fulde navn, adresse og opsigelsesårsag. I emnefeltet skriver du: Opsigelse af medlemskab.
                    </p>
                    <p>
                        Du er naturligvis altid velkommen til at blive medlem igen.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Membership;