"use client"

import { useState } from "react";



const Foldout = () => {

const [sign, setSign] = useState('+')
const [expanded, setExpanded] = useState(true)

function displayMore() {
    if (expanded) {
        setSign('-')
        setExpanded(!expanded)
    } else {
        setSign('+')
        setExpanded(!expanded)
    }
}

const FoldoutStyle = {
    height: expanded ? 90 : "auto",
    overflow: expanded ? "hidden" : "visible",
    
}

const PlusMinusSign = {
    fontFamily: "Helvetica",
    fontSize: "20px",
}

    return (
    <div onClick={displayMore} style={FoldoutStyle} className="w-full cursor-pointer border-4 border-primary bg-bgDark max-w-120 border-4 gap-4 flex flex-col p-4">
          <div className="flex flex-row items-center gap-4">
            <div className="h-8 w-8 border-2 border-primary bg-white flex flex-col justift-center items-center p-0">
                <p style={PlusMinusSign} className="">{sign}</p>
            </div>
            <h3 className="header-two">Hvad er ordblindhed?</h3>
            </div>

            <div className="w-full">
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime corrupti beatae dignissimos tenetur, ullam repellat corporis quae quis itaque voluptatibus illo autem sapiente sed, commodi, laborum enim perferendis. Consectetur earum eius eligendi sit quaerat dolor fugiat. Rem provident laudantium totam eaque nam dolore accusamus dolorum? Laborum sint totam architecto magnam?</p>
            </div>
    </div>
    )
}

export default Foldout;