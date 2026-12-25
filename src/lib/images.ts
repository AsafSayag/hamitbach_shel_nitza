// Every photo of the site, imported statically so Next.js can serve it in the size the
// screen needs, with a content hash in the address (safe to cache for a long time).
// A new photo: put the .webp in public/images, add one import and one line in IMAGES.
// A missing or misspelled name fails the build instead of showing a broken image.
import type { StaticImageData } from "next/image";

import aNitza from "../../public/images/a-nitza.webp";
import eBourekas from "../../public/images/e-bourekas.webp";
import eFruit from "../../public/images/e-fruit.webp";
import eFruit2 from "../../public/images/e-fruit2.webp";
import ePhyllo from "../../public/images/e-phyllo.webp";
import ePizzas from "../../public/images/e-pizzas.webp";
import eRolls from "../../public/images/e-rolls.webp";
import eSandwiches from "../../public/images/e-sandwiches.webp";
import eTable from "../../public/images/e-table.webp";
import eTortilla from "../../public/images/e-tortilla.webp";
import eVeg from "../../public/images/e-veg.webp";
import hCake from "../../public/images/h-cake.webp";
import hCups from "../../public/images/h-cups.webp";
import hCups2 from "../../public/images/h-cups2.webp";
import logo from "../../public/images/logo.webp";
import pAlfajores from "../../public/images/p-alfajores.webp";
import pBalls from "../../public/images/p-balls.webp";
import pBirthdayCustom from "../../public/images/p-birthday-custom.webp";
import pBiscuit from "../../public/images/p-biscuit.webp";
import pBrownies from "../../public/images/p-brownies.webp";
import pChocolate from "../../public/images/p-chocolate.webp";
import pCrumb from "../../public/images/p-crumb.webp";
import pCups from "../../public/images/p-cups.webp";
import pGarlic from "../../public/images/p-garlic.webp";
import pKrembo from "../../public/images/p-krembo.webp";
import pLotusBars from "../../public/images/p-lotus-bars.webp";
import pLotusCheesecake from "../../public/images/p-lotus-cheesecake.webp";
import pMaple from "../../public/images/p-maple.webp";
import pMarble from "../../public/images/p-marble.webp";
import pOrange from "../../public/images/p-orange.webp";
import pOrangeLoaf from "../../public/images/p-orange-loaf.webp";
import pPasta from "../../public/images/p-pasta.webp";
import pPuffs from "../../public/images/p-puffs.webp";
import pRolled from "../../public/images/p-rolled.webp";
import pSavory from "../../public/images/p-savory.webp";
import pSemolina from "../../public/images/p-semolina.webp";
import pShakshuka from "../../public/images/p-shakshuka.webp";
import pSnow from "../../public/images/p-snow.webp";

export const IMAGES = {
  "a-nitza": aNitza,
  "e-bourekas": eBourekas,
  "e-fruit": eFruit,
  "e-fruit2": eFruit2,
  "e-phyllo": ePhyllo,
  "e-pizzas": ePizzas,
  "e-rolls": eRolls,
  "e-sandwiches": eSandwiches,
  "e-table": eTable,
  "e-tortilla": eTortilla,
  "e-veg": eVeg,
  "h-cake": hCake,
  "h-cups": hCups,
  "h-cups2": hCups2,
  "logo": logo,
  "p-alfajores": pAlfajores,
  "p-balls": pBalls,
  "p-birthday-custom": pBirthdayCustom,
  "p-biscuit": pBiscuit,
  "p-brownies": pBrownies,
  "p-chocolate": pChocolate,
  "p-crumb": pCrumb,
  "p-cups": pCups,
  "p-garlic": pGarlic,
  "p-krembo": pKrembo,
  "p-lotus-bars": pLotusBars,
  "p-lotus-cheesecake": pLotusCheesecake,
  "p-maple": pMaple,
  "p-marble": pMarble,
  "p-orange": pOrange,
  "p-orange-loaf": pOrangeLoaf,
  "p-pasta": pPasta,
  "p-puffs": pPuffs,
  "p-rolled": pRolled,
  "p-savory": pSavory,
  "p-semolina": pSemolina,
  "p-shakshuka": pShakshuka,
  "p-snow": pSnow,
} satisfies Record<string, StaticImageData>;

export type ImageName = keyof typeof IMAGES;
