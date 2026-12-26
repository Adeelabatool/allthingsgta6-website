/** The 35 lines of the in-game 100% checklist, as listed by SixShore from PowerPyx. */
export const COMPLETION: {
  name: string;
  items: { id: string; name: string; need: string }[];
}[] = [
  {
    name: "Story and tasks",
    items: [
      { id: "finish-the-story", name: "Finish the story", need: "All chapters" },
      { id: "optional-tasks", name: "Optional tasks", need: "100" },
      { id: "gang-operations", name: "Gang operations", need: "All 39" },
      { id: "bank-jobs", name: "Bank jobs", need: "All 22" },
      { id: "payday-loan-jobs", name: "Payday loan jobs", need: "All 7" },
      { id: "smash-and-grabs", name: "Smash and grabs", need: "34 of 35" },
      { id: "stick-ups", name: "Stick-ups", need: "50 of 91" },
      { id: "narcotics-fenced", name: "Narcotics fenced", need: "$100,000" },
      { id: "jewelry-fenced", name: "Jewelry fenced", need: "$100,000" },
      { id: "marked-bills-fenced", name: "Marked bills fenced", need: "$250,000" },
      { id: "vaults", name: "Vaults", need: "All 8" },
      { id: "vehicles-fenced", name: "Vehicles fenced", need: "$200,000" },
    ],
  },
  {
    name: "Exploration and activities",
    items: [
      { id: "kenton-s-treasure-sets", name: "Kenton's treasure sets", need: "5 of 7" },
      { id: "collectible-card-sets", name: "Collectible card sets", need: "15 of 18" },
      { id: "waink-locations-scanned", name: "WAiNK locations scanned", need: "100" },
      { id: "underwater-discoveries", name: "Underwater discoveries", need: "All 33" },
      { id: "magazines-books-and-comics", name: "Magazines, books and comics", need: "30 of 34" },
      { id: "meditation-spots", name: "Meditation spots", need: "15 of 18" },
      {
        id: "cocaine-flamingos-destroyed",
        name: "Cocaine flamingos destroyed",
        need: "100 of 125",
      },
      { id: "unique-playlists", name: "Unique playlists", need: "Both 2" },
      { id: "styles-discovered", name: "Styles discovered", need: "70 of 79" },
      { id: "unique-races-won", name: "Unique races won", need: "30 of 40" },
      { id: "race-challenge-gold-medals", name: "Race challenge gold medals", need: "10 of 13" },
      { id: "shooting-range-gold-medals", name: "Shooting range gold medals", need: "All 42" },
      { id: "video-games-played", name: "Video games played", need: "All 4" },
      { id: "pool-opponents-beaten", name: "Pool opponents beaten", need: "5 of 7" },
      { id: "mini-golf-locations", name: "Mini golf locations", need: "2 of 3" },
      { id: "basketball-hoops", name: "Basketball hoops", need: "90 of 100" },
      { id: "drone-time-trials", name: "Drone time trials", need: "All 42" },
      { id: "stunts", name: "Stunts", need: "300 of 397" },
      { id: "challenges", name: "Challenges", need: "70 of 80" },
      { id: "bret-s-target-decks", name: "Bret's Target Decks", need: "All 15" },
    ],
  },
  {
    name: "Discovery",
    items: [
      { id: "base-vehicles-scanned", name: "Base vehicles scanned", need: "200 of 277" },
      { id: "standard-weapons-found", name: "Standard weapons found", need: "50 of 66" },
      { id: "animals-studied", name: "Animals studied", need: "100" },
    ],
  },
];
