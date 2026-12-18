import React from "react";
import EventCard from "../components/event_card";

const Events = () => {
    return (
        <div className="content-container bg-bg flex flex-col m-auto">
            <h1 className="header-one">
                Events
            </h1>
            <div className="w-full grid xl:grid-cols-2 grid-cols-1 justify-between justify-items-center">
                <EventCard module="1"/>
                <EventCard module="2"/>
                <EventCard module="3"/>
            </div>
        </div>
    )
}

export default Events;