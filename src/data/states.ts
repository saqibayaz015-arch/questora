export type DirectoryState = {
  slug: string;
  name: string;
  /** Tile and page heading, e.g. "Texas State". */
  label: string;
  abbr: string;
  image: string;
};

export const STATES: DirectoryState[] = [
  { slug: "alabama", name: "Alabama", label: "Alabama State", abbr: "AL", image: "/images/states/alabama.jpg" },
  { slug: "alaska", name: "Alaska", label: "Alaska State", abbr: "AK", image: "/images/states/alaska.jpg" },
  { slug: "arizona", name: "Arizona", label: "Arizona State", abbr: "AZ", image: "/images/states/arizona.jpg" },
  { slug: "arkansas", name: "Arkansas", label: "Arkansas State", abbr: "AR", image: "/images/states/arkansas.jpg" },
  { slug: "california", name: "California", label: "California State", abbr: "CA", image: "/images/states/california.jpg" },
  { slug: "colorado", name: "Colorado", label: "Colorado State", abbr: "CO", image: "/images/states/colorado.jpg" },
  { slug: "connecticut", name: "Connecticut", label: "Connecticut State", abbr: "CT", image: "/images/states/connecticut.jpg" },
  { slug: "delaware", name: "Delaware", label: "Delaware State", abbr: "DE", image: "/images/states/delaware.jpg" },
  { slug: "district-of-columbia", name: "District of Columbia", label: "District of Columbia", abbr: "DC", image: "/images/states/district-of-columbia.jpg" },
  { slug: "florida", name: "Florida", label: "Florida State", abbr: "FL", image: "/images/states/florida.jpg" },
  { slug: "georgia", name: "Georgia", label: "Georgia State", abbr: "GA", image: "/images/states/georgia.jpg" },
  { slug: "guam", name: "Guam", label: "Guam", abbr: "GU", image: "/images/states/guam.jpg" },
  { slug: "hawaii", name: "Hawaii", label: "Hawaii State", abbr: "HI", image: "/images/states/hawaii.jpg" },
  { slug: "idaho", name: "Idaho", label: "Idaho State", abbr: "ID", image: "/images/states/idaho.jpg" },
  { slug: "illinois", name: "Illinois", label: "Illinois State", abbr: "IL", image: "/images/states/illinois.jpg" },
  { slug: "indiana", name: "Indiana", label: "Indiana State", abbr: "IN", image: "/images/states/indiana.jpg" },
  { slug: "iowa", name: "Iowa", label: "Iowa State", abbr: "IA", image: "/images/states/iowa.jpg" },
  { slug: "kansas", name: "Kansas", label: "Kansas State", abbr: "KS", image: "/images/states/kansas.jpg" },
  { slug: "kentucky", name: "Kentucky", label: "Kentucky State", abbr: "KY", image: "/images/states/kentucky.jpg" },
  { slug: "louisiana", name: "Louisiana", label: "Louisiana State", abbr: "LA", image: "/images/states/louisiana.jpg" },
  { slug: "maine", name: "Maine", label: "Maine State", abbr: "ME", image: "/images/states/maine.jpg" },
  { slug: "maryland", name: "Maryland", label: "Maryland State", abbr: "MD", image: "/images/states/maryland.jpg" },
  { slug: "massachusetts", name: "Massachusetts", label: "Massachusetts State", abbr: "MA", image: "/images/states/massachusetts.jpg" },
  { slug: "michigan", name: "Michigan", label: "Michigan State", abbr: "MI", image: "/images/states/michigan.jpg" },
  { slug: "minnesota", name: "Minnesota", label: "Minnesota State", abbr: "MN", image: "/images/states/minnesota.jpg" },
  { slug: "mississippi", name: "Mississippi", label: "Mississippi State", abbr: "MS", image: "/images/states/mississippi.jpg" },
  { slug: "missouri", name: "Missouri", label: "Missouri State", abbr: "MO", image: "/images/states/missouri.jpg" },
  { slug: "montana", name: "Montana", label: "Montana State", abbr: "MT", image: "/images/states/montana.jpg" },
  { slug: "nebraska", name: "Nebraska", label: "Nebraska State", abbr: "NE", image: "/images/states/nebraska.jpg" },
  { slug: "nevada", name: "Nevada", label: "Nevada State", abbr: "NV", image: "/images/states/nevada.jpg" },
  { slug: "new-hampshire", name: "New Hampshire", label: "New Hampshire State", abbr: "NH", image: "/images/states/new-hampshire.jpg" },
  { slug: "new-jersey", name: "New Jersey", label: "New Jersey State", abbr: "NJ", image: "/images/states/new-jersey.jpg" },
  { slug: "new-mexico", name: "New Mexico", label: "New Mexico State", abbr: "NM", image: "/images/states/new-mexico.jpg" },
  { slug: "new-york", name: "New York", label: "New York State", abbr: "NY", image: "/images/states/new-york.jpg" },
  { slug: "north-carolina", name: "North Carolina", label: "North Carolina State", abbr: "NC", image: "/images/states/north-carolina.jpg" },
  { slug: "north-dakota", name: "North Dakota", label: "North Dakota State", abbr: "ND", image: "/images/states/north-dakota.jpg" },
  { slug: "ohio", name: "Ohio", label: "Ohio State", abbr: "OH", image: "/images/states/ohio.jpg" },
  { slug: "oklahoma", name: "Oklahoma", label: "Oklahoma State", abbr: "OK", image: "/images/states/oklahoma.jpg" },
  { slug: "oregon", name: "Oregon", label: "Oregon State", abbr: "OR", image: "/images/states/oregon.jpg" },
  { slug: "pennsylvania", name: "Pennsylvania", label: "Pennsylvania State", abbr: "PA", image: "/images/states/pennsylvania.jpg" },
  { slug: "puerto-rico", name: "Puerto Rico", label: "Puerto Rico", abbr: "PR", image: "/images/states/puerto-rico.jpg" },
  { slug: "rhode-island", name: "Rhode Island", label: "Rhode Island State", abbr: "RI", image: "/images/states/rhode-island.jpg" },
  { slug: "south-carolina", name: "South Carolina", label: "South Carolina State", abbr: "SC", image: "/images/states/south-carolina.jpg" },
  { slug: "south-dakota", name: "South Dakota", label: "South Dakota State", abbr: "SD", image: "/images/states/south-dakota.jpg" },
  { slug: "tennessee", name: "Tennessee", label: "Tennessee State", abbr: "TN", image: "/images/states/tennessee.jpg" },
  { slug: "texas", name: "Texas", label: "Texas State", abbr: "TX", image: "/images/states/texas.jpg" },
  { slug: "us-virgin-islands", name: "US Virgin Islands", label: "US Virgin Islands", abbr: "VI", image: "/images/states/us-virgin-islands.jpg" },
  { slug: "utah", name: "Utah", label: "Utah State", abbr: "UT", image: "/images/states/utah.jpg" },
  { slug: "vermont", name: "Vermont", label: "Vermont State", abbr: "VT", image: "/images/states/vermont.jpg" },
  { slug: "virginia", name: "Virginia", label: "Virginia State", abbr: "VA", image: "/images/states/virginia.jpg" },
  { slug: "washington", name: "Washington", label: "Washington State", abbr: "WA", image: "/images/states/washington.jpg" },
  { slug: "west-virginia", name: "West Virginia", label: "West Virginia State", abbr: "WV", image: "/images/states/west-virginia.jpg" },
  { slug: "wisconsin", name: "Wisconsin", label: "Wisconsin State", abbr: "WI", image: "/images/states/wisconsin.jpg" },
  { slug: "wyoming", name: "Wyoming", label: "Wyoming State", abbr: "WY", image: "/images/states/wyoming.jpg" },
];

export function findState(slug: string): DirectoryState | undefined {
  return STATES.find((state) => state.slug === slug.toLowerCase());
}
