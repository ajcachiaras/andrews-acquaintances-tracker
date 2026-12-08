// Andrew's Acquaintances — weekly scores, 2026 season
// Guillotine format: the lowest score each week is eliminated.
// To add a week: push a score onto every still-alive team's array (or null
// for teams already out) and add the week number to WEEKS.

const LEAGUE_DATA = {
  generated: "2026-12-08",
  weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  eliminated: {"10": 1, "17": 2, "12": 3, "14": 4, "2": 5, "3": 6, "13": 7, "15": 8, "4": 8, "1": 9, "5": 10, "9": 11, "11": 12, "7": 13},
  notes: {
    "8": "Double elimination — the league cut the bottom two this week."
  },
  teams: {
    "1":  "Culpepper's Love Boat",
    "2":  "Jaxson Dart's ReachAround",
    "3":  "Ray Rice's elevator pitch",
    "4":  "Tom Brady's Ladies",
    "5":  "Jeff Garcia's Door Step",
    "6":  "Ladanians cousin",
    "7":  "McNabb's Camp Crush",
    "8":  "Baker's Wife's Husband",
    "9":  "John Elway's Caddy",
    "10": "Qadry Ismail's Womb",
    "11": "Aqib Talib's Starboard",
    "12": "lane's johnson's fluffer",
    "13": "Naber's Brown Goat",
    "14": "ChrisSnee's Father-in-law",
    "15": "Russini's Side Piece",
    "16": "Frank Gore's Spike Coach",
    "17": "Max's team",
    "18": "TB12's Never Around",
    "19": "George Pickens' Worms"
  },
  points: {
    "1":  [95.73, 82.70, 88.03, 102.21, 151.63, 144.04, 83.47, 110.22, 77.90, null, null, null, null],
    "2":  [78.40, 89.60, 117.41, 118.22, 64.95, null, null, null, null, null, null, null, null],
    "3":  [91.76, 86.13, 108.84, 102.15, 123.39, 59.78, null, null, null, null, null, null, null],
    "4":  [86.34, 92.48, 102.26, 139.98, 90.79, 99.15, 124.24, 106.10, null, null, null, null, null],
    "5":  [88.56, 86.72, 92.06, 81.42, 91.95, 70.60, 109.72, 109.91, 108.99, 108.40, null, null, null],
    "6":  [69.66, 85.23, 79.53, 133.62, 83.25, 88.62, 111.48, 191.82, 113.72, 195.73, 213.21, 207.44, 188.97],
    "7":  [74.82, 91.18, 93.30, 78.54, 133.69, 121.66, 109.72, 132.34, 127.23, 182.35, 126.29, 208.56, 151.53],
    "8":  [98.86, 48.89, 63.67, 152.28, 84.21, 95.05, 102.82, 106.46, 108.37, 161.43, 166.35, 149.17, 172.83],
    "9":  [83.34, 128.88, 111.94, 121.18, 123.86, 95.34, 126.31, 129.70, 147.84, 112.04, 100.71, null, null],
    "10": [60.21, null, null, null, null, null, null, null, null, null, null, null, null],
    "11": [67.80, 66.28, 80.03, 92.32, 127.41, 69.41, 141.02, 154.24, 163.30, 144.71, 126.51, 137.58, null],
    "12": [102.72, 92.62, 60.16, null, null, null, null, null, null, null, null, null, null],
    "13": [73.84, 68.10, 78.35, 119.64, 74.97, 62.12, 63.08, null, null, null, null, null, null],
    "14": [88.84, 82.13, 108.84, 72.06, null, null, null, null, null, null, null, null, null],
    "15": [89.87, 95.61, 79.33, 78.77, 91.95, 97.63, 104.85, 95.81, null, null, null, null, null],
    "16": [97.90, 64.81, 71.28, 124.73, 81.39, 165.44, 137.93, 123.80, 167.83, 168.55, 164.96, 157.95, 178.58],
    "17": [62.01, 46.47, null, null, null, null, null, null, null, null, null, null, null],
    "18": [83.30, 122.26, 109.39, 81.10, 86.84, 83.87, 107.73, 141.28, 129.26, 169.25, 103.00, 143.89, 161.93],
    "19": [81.56, 107.30, 104.19, 73.48, 103.50, 93.47, 112.88, 121.30, 101.46, 161.74, 118.64, 181.59, 153.66]
  }
};
