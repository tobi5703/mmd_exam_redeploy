const EmployeeCard = ({titel = "Title" , img, periode = "Periode", telefon = "12345678", email_en = "email@email.email", email_to = ""}: 
    {titel?:string, img?:any, periode?:string, telefon?:string, email_en?:string, email_to?:string}) => {
    return(
        <div className="w-full flex flex-col items-center gap-2">
            <h3 className="header-three">
                {titel }
            </h3>
            <div className="w-full bg-primary h-60"></div>
                <p>
                    Periode: {periode }
                </p>
                <p>
                    Telefon Nummer: {telefon}</p>
                <p> Email 1: {email_en }</p>
                <p>{email_to}</p>
        </div>
    )
}

export default EmployeeCard;