// Numbers behind the two project pages. Plain data, so it is easy to refresh.
//
// hdb:    coefficients of the linear regression saved in
//         github.com/alsonlhy/HDB-Resale-Analysis (hdb_model.pkl).
//         Ang Mo Kio is the baseline town, so its adjustment is 0.
//         Floor rank 1 is floors 1 to 3, rank 2 is floors 4 to 6, and so on.
// hawker: yearly averages of the monthly prices in
//         github.com/alsonlhy/singapore-cpi-dashboard (Data/tableau_data.csv).
//         "paid" is the price at the time; "real" is in 2019 dollars.
window.SITE_DATA = {
  hdb: {
    intercept: 265528.04,
    perSqm: 5025.0095,
    perYear: -6354.6083,
    perFloorRank: 14263.0283,
    towns: {
      "Ang Mo Kio": 0.0,
      "Bedok": -20122.89,
      "Bishan": 89701.56,
      "Bukit Batok": -98950.13,
      "Bukit Merah": 85820.84,
      "Bukit Panjang": -167118.33,
      "Bukit Timah": 192639.49,
      "Central Area": 157711.31,
      "Choa Chu Kang": -203403.11,
      "Clementi": 30077.05,
      "Geylang": 40854.14,
      "Hougang": -91896.95,
      "Jurong East": -98045.68,
      "Jurong West": -162604.66,
      "Kallang/Whampoa": 62088.47,
      "Marine Parade": 129762.8,
      "Pasir Ris": -125354.88,
      "Punggol": -164144.39,
      "Queenstown": 94266.45,
      "Sembawang": -188844.87,
      "Sengkang": -176618.7,
      "Serangoon": -4459.71,
      "Tampines": -57384.29,
      "Toa Payoh": 61000.74,
      "Woodlands": -182879.14,
      "Yishun": -130991.89,
    },
  },
  hawker: {
    firstYear: 2014,
    items: [
      { name: "Chicken rice", unit: "plate",
        paid: [3.15, 3.21, 3.25, 3.29, 3.36, 3.4, 3.47, 3.54, 3.86, 4.15, 4.22],
        real: [3.24, 3.31, 3.36, 3.4, 3.47, 3.4, 3.43, 3.45, 3.55, 3.6, 3.56] },
      { name: "Economical rice", unit: "plate",
        paid: [3.08, 3.15, 3.22, 3.27, 3.29, 3.34, 3.37, 3.4, 3.58, 3.82, 3.9],
        real: [3.18, 3.25, 3.32, 3.37, 3.4, 3.34, 3.33, 3.31, 3.3, 3.32, 3.28] },
      { name: "Fishball noodles", unit: "bowl",
        paid: [3.15, 3.21, 3.26, 3.31, 3.38, 3.45, 3.5, 3.56, 3.77, 4.13, 4.32],
        real: [3.25, 3.31, 3.37, 3.42, 3.48, 3.45, 3.46, 3.47, 3.48, 3.58, 3.64] },
      { name: "Mee rebus", unit: "bowl",
        paid: [2.99, 3.01, 3.07, 3.16, 3.22, 3.26, 3.3, 3.32, 3.55, 3.79, 3.97],
        real: [3.08, 3.11, 3.17, 3.26, 3.32, 3.26, 3.26, 3.23, 3.27, 3.29, 3.34] },
      { name: "Chicken nasi briyani", unit: "plate",
        paid: [5.1, 5.18, 5.32, 5.5, 5.56, 5.58, 5.65, 5.79, 6.22, 6.52, 6.68],
        real: [5.26, 5.34, 5.49, 5.68, 5.74, 5.58, 5.58, 5.64, 5.74, 5.66, 5.62] },
      { name: "Fried carrot cake", unit: "plate",
        paid: [2.79, 2.85, 2.89, 2.94, 3.01, 3.05, 3.09, 3.14, 3.35, 3.52, 3.7],
        real: [2.88, 2.94, 2.98, 3.03, 3.1, 3.05, 3.05, 3.05, 3.09, 3.05, 3.11] },
      { name: "Roti prata, plain", unit: "piece",
        paid: [0.96, 1.0, 1.02, 1.05, 1.07, 1.09, 1.1, 1.12, 1.2, 1.27, 1.31],
        real: [0.99, 1.03, 1.05, 1.08, 1.11, 1.09, 1.09, 1.09, 1.11, 1.11, 1.1] },
      { name: "Ice kachang", unit: "bowl",
        paid: [1.89, 1.9, 1.93, 1.96, 1.98, 2.03, 2.07, 2.14, 2.28, 2.44, 2.54],
        real: [1.95, 1.96, 1.99, 2.03, 2.05, 2.03, 2.05, 2.08, 2.1, 2.12, 2.13] },
      { name: "Coffee or tea with milk", unit: "cup",
        paid: [1.07, 1.09, 1.11, 1.14, 1.15, 1.17, 1.17, 1.19, 1.25, 1.34, 1.41],
        real: [1.1, 1.12, 1.15, 1.18, 1.19, 1.17, 1.16, 1.16, 1.16, 1.16, 1.19] },
    ],
  },
};
