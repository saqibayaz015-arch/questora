import img0 from "@/assets/states/alabama.jpg.asset.json";
import img1 from "@/assets/states/alaska.jpg.asset.json";
import img2 from "@/assets/states/arizona.jpg.asset.json";
import img3 from "@/assets/states/arkansas.jpg.asset.json";
import img4 from "@/assets/states/california.jpg.asset.json";
import img5 from "@/assets/states/colorado.jpg.asset.json";
import img6 from "@/assets/states/connecticut.jpg.asset.json";
import img7 from "@/assets/states/delaware.jpg.asset.json";
import img8 from "@/assets/states/district-of-columbia.jpg.asset.json";
import img9 from "@/assets/states/florida.jpg.asset.json";
import img10 from "@/assets/states/georgia.jpg.asset.json";
import img11 from "@/assets/states/guam.jpg.asset.json";
import img12 from "@/assets/states/hawaii.jpg.asset.json";
import img13 from "@/assets/states/idaho.jpg.asset.json";
import img14 from "@/assets/states/illinois.jpg.asset.json";
import img15 from "@/assets/states/indiana.jpg.asset.json";
import img16 from "@/assets/states/iowa.jpg.asset.json";
import img17 from "@/assets/states/kansas.jpg.asset.json";
import img18 from "@/assets/states/kentucky.jpg.asset.json";
import img19 from "@/assets/states/louisiana.jpg.asset.json";
import img20 from "@/assets/states/maine.jpg.asset.json";
import img21 from "@/assets/states/maryland.jpg.asset.json";
import img22 from "@/assets/states/massachusetts.jpg.asset.json";
import img23 from "@/assets/states/michigan.jpg.asset.json";
import img24 from "@/assets/states/minnesota.jpg.asset.json";
import img25 from "@/assets/states/mississippi.jpg.asset.json";
import img26 from "@/assets/states/missouri.jpg.asset.json";
import img27 from "@/assets/states/montana.jpg.asset.json";
import img28 from "@/assets/states/nebraska.jpg.asset.json";
import img29 from "@/assets/states/nevada.jpg.asset.json";
import img30 from "@/assets/states/new-hampshire.jpg.asset.json";
import img31 from "@/assets/states/new-jersey.jpg.asset.json";
import img32 from "@/assets/states/new-mexico.jpg.asset.json";
import img33 from "@/assets/states/new-york.jpg.asset.json";
import img34 from "@/assets/states/north-carolina.jpg.asset.json";
import img35 from "@/assets/states/north-dakota.jpg.asset.json";
import img36 from "@/assets/states/ohio.jpg.asset.json";
import img37 from "@/assets/states/oklahoma.jpg.asset.json";
import img38 from "@/assets/states/oregon.jpg.asset.json";
import img39 from "@/assets/states/pennsylvania.jpg.asset.json";
import img40 from "@/assets/states/puerto-rico.jpg.asset.json";
import img41 from "@/assets/states/rhode-island.jpg.asset.json";
import img42 from "@/assets/states/south-carolina.jpg.asset.json";
import img43 from "@/assets/states/south-dakota.jpg.asset.json";
import img44 from "@/assets/states/tennessee.jpg.asset.json";
import img45 from "@/assets/states/texas.jpg.asset.json";
import img46 from "@/assets/states/us-virgin-islands.jpg.asset.json";
import img47 from "@/assets/states/utah.jpg.asset.json";
import img48 from "@/assets/states/vermont.jpg.asset.json";
import img49 from "@/assets/states/virginia.jpg.asset.json";
import img50 from "@/assets/states/washington.jpg.asset.json";
import img51 from "@/assets/states/west-virginia.jpg.asset.json";
import img52 from "@/assets/states/wisconsin.jpg.asset.json";
import img53 from "@/assets/states/wyoming.jpg.asset.json";

export type DirectoryState = {
  slug: string;
  name: string;
  /** Tile and page heading, e.g. "Texas State". */
  label: string;
  abbr: string;
  image: string;
};

export const STATES: DirectoryState[] = [
  { slug: "alabama", name: "Alabama", label: "Alabama State", abbr: "AL", image: img0.url },
  { slug: "alaska", name: "Alaska", label: "Alaska State", abbr: "AK", image: img1.url },
  { slug: "arizona", name: "Arizona", label: "Arizona State", abbr: "AZ", image: img2.url },
  { slug: "arkansas", name: "Arkansas", label: "Arkansas State", abbr: "AR", image: img3.url },
  { slug: "california", name: "California", label: "California State", abbr: "CA", image: img4.url },
  { slug: "colorado", name: "Colorado", label: "Colorado State", abbr: "CO", image: img5.url },
  { slug: "connecticut", name: "Connecticut", label: "Connecticut State", abbr: "CT", image: img6.url },
  { slug: "delaware", name: "Delaware", label: "Delaware State", abbr: "DE", image: img7.url },
  { slug: "district-of-columbia", name: "District of Columbia", label: "District of Columbia", abbr: "DC", image: img8.url },
  { slug: "florida", name: "Florida", label: "Florida State", abbr: "FL", image: img9.url },
  { slug: "georgia", name: "Georgia", label: "Georgia State", abbr: "GA", image: img10.url },
  { slug: "guam", name: "Guam", label: "Guam", abbr: "GU", image: img11.url },
  { slug: "hawaii", name: "Hawaii", label: "Hawaii State", abbr: "HI", image: img12.url },
  { slug: "idaho", name: "Idaho", label: "Idaho State", abbr: "ID", image: img13.url },
  { slug: "illinois", name: "Illinois", label: "Illinois State", abbr: "IL", image: img14.url },
  { slug: "indiana", name: "Indiana", label: "Indiana State", abbr: "IN", image: img15.url },
  { slug: "iowa", name: "Iowa", label: "Iowa State", abbr: "IA", image: img16.url },
  { slug: "kansas", name: "Kansas", label: "Kansas State", abbr: "KS", image: img17.url },
  { slug: "kentucky", name: "Kentucky", label: "Kentucky State", abbr: "KY", image: img18.url },
  { slug: "louisiana", name: "Louisiana", label: "Louisiana State", abbr: "LA", image: img19.url },
  { slug: "maine", name: "Maine", label: "Maine State", abbr: "ME", image: img20.url },
  { slug: "maryland", name: "Maryland", label: "Maryland State", abbr: "MD", image: img21.url },
  { slug: "massachusetts", name: "Massachusetts", label: "Massachusetts State", abbr: "MA", image: img22.url },
  { slug: "michigan", name: "Michigan", label: "Michigan State", abbr: "MI", image: img23.url },
  { slug: "minnesota", name: "Minnesota", label: "Minnesota State", abbr: "MN", image: img24.url },
  { slug: "mississippi", name: "Mississippi", label: "Mississippi State", abbr: "MS", image: img25.url },
  { slug: "missouri", name: "Missouri", label: "Missouri State", abbr: "MO", image: img26.url },
  { slug: "montana", name: "Montana", label: "Montana State", abbr: "MT", image: img27.url },
  { slug: "nebraska", name: "Nebraska", label: "Nebraska State", abbr: "NE", image: img28.url },
  { slug: "nevada", name: "Nevada", label: "Nevada State", abbr: "NV", image: img29.url },
  { slug: "new-hampshire", name: "New Hampshire", label: "New Hampshire State", abbr: "NH", image: img30.url },
  { slug: "new-jersey", name: "New Jersey", label: "New Jersey State", abbr: "NJ", image: img31.url },
  { slug: "new-mexico", name: "New Mexico", label: "New Mexico State", abbr: "NM", image: img32.url },
  { slug: "new-york", name: "New York", label: "New York State", abbr: "NY", image: img33.url },
  { slug: "north-carolina", name: "North Carolina", label: "North Carolina State", abbr: "NC", image: img34.url },
  { slug: "north-dakota", name: "North Dakota", label: "North Dakota State", abbr: "ND", image: img35.url },
  { slug: "ohio", name: "Ohio", label: "Ohio State", abbr: "OH", image: img36.url },
  { slug: "oklahoma", name: "Oklahoma", label: "Oklahoma State", abbr: "OK", image: img37.url },
  { slug: "oregon", name: "Oregon", label: "Oregon State", abbr: "OR", image: img38.url },
  { slug: "pennsylvania", name: "Pennsylvania", label: "Pennsylvania State", abbr: "PA", image: img39.url },
  { slug: "puerto-rico", name: "Puerto Rico", label: "Puerto Rico", abbr: "PR", image: img40.url },
  { slug: "rhode-island", name: "Rhode Island", label: "Rhode Island State", abbr: "RI", image: img41.url },
  { slug: "south-carolina", name: "South Carolina", label: "South Carolina State", abbr: "SC", image: img42.url },
  { slug: "south-dakota", name: "South Dakota", label: "South Dakota State", abbr: "SD", image: img43.url },
  { slug: "tennessee", name: "Tennessee", label: "Tennessee State", abbr: "TN", image: img44.url },
  { slug: "texas", name: "Texas", label: "Texas State", abbr: "TX", image: img45.url },
  { slug: "us-virgin-islands", name: "US Virgin Islands", label: "US Virgin Islands", abbr: "VI", image: img46.url },
  { slug: "utah", name: "Utah", label: "Utah State", abbr: "UT", image: img47.url },
  { slug: "vermont", name: "Vermont", label: "Vermont State", abbr: "VT", image: img48.url },
  { slug: "virginia", name: "Virginia", label: "Virginia State", abbr: "VA", image: img49.url },
  { slug: "washington", name: "Washington", label: "Washington State", abbr: "WA", image: img50.url },
  { slug: "west-virginia", name: "West Virginia", label: "West Virginia State", abbr: "WV", image: img51.url },
  { slug: "wisconsin", name: "Wisconsin", label: "Wisconsin State", abbr: "WI", image: img52.url },
  { slug: "wyoming", name: "Wyoming", label: "Wyoming State", abbr: "WY", image: img53.url },
];

export function findState(slug: string): DirectoryState | undefined {
  return STATES.find((state) => state.slug === slug.toLowerCase());
}
