import { ReactNode } from "react";
import { LinkSidebar } from "../LinkSidebar";
 
import { faHome, faMedal ,faInfo, faBuilding, faTimes} from '@fortawesome/free-solid-svg-icons';
export function ListLinks() {
  return (
    <>
      <ul className="text-sm mt-6 hidden md:block" id="menu">
       <LinkSidebar icon={faHome} link="/" title="Home"/>
       <LinkSidebar icon={faBuilding} link="/restaurants" title="Restaurants"/>
       <LinkSidebar icon={faMedal} link="/recettes" title="Recipes"/>
       <LinkSidebar icon={faTimes} link="/horaires" title="Opening hours"/>
       <LinkSidebar icon={faInfo} link="/propos" title="About"/>
  
      </ul>
    </>
  );
}
