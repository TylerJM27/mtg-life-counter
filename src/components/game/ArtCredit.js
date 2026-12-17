import React from "react";
import { getArtist } from "../../api/scryfall";

// The cropped art leaves out the artist and copyright printed on the card
const ArtCredit = ({ card }) => (
    <p className="art-credit relative z-10 max-w-full flex-shrink-0 text-center bg-black bg-opacity-75 px-1 rounded font-mtg text-white">
        Art: {getArtist(card) ?? "Unknown artist"}, ©&nbsp;Wizards
    </p>
);

export default ArtCredit;
