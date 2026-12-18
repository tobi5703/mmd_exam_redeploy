import Link from "next/link";
import Image from "next/image";

const EventCard = ({module = "1"}:{module:string}) => {
    return(
        <div className="event-card scrollable-stop h-115 lg:min-w-123 lg:max-w-123 min-w-90 bg-secondary mb-2 flex flex-col p-4">
            <div className="w-full h-62 border-2 border-black">
            </div>
            <h3 className="header-three text-zinc-50">
                Lær at bruge AI i dit arbejdsliv - Modul {module}: Hvad er AI? (Online)
            </h3>
            <div >
                <p className="event-card">20 januar 2027</p>
                <p className="event-card">16:30 - 17:30</p>
            </div>
            <div className="mt-5 flex flex-row gap-4 items-center">
                <Link href="/" className="button-card" >
                Hent Billet
                </Link>
                <p className="event-card">Gratis Event</p>
            </div>
        </div>
    )
}

export default EventCard;
