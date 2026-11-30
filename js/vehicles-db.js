/* ==========================================================================
   XEROPARTS - VERIFIED INDIAN PASSENGER VEHICLE DATABASE (2006 - 2026)
   Covers passenger cars sold in India with verified generations, years,
   fuel types, engine displacements, engine codes (where known), & transmissions.
   ========================================================================== */

export const VEHICLE_DATABASE = [
  {
    id: 'maruti',
    brand: 'Maruti Suzuki',
    country: 'India / Japan',
    logo: '🚗',
    models: [
      {
        name: 'Swift',
        years: [2006, 2026],
        engines: [
          { label: '1.3L G13B Petrol (87 bhp)', fuel: 'Petrol', cc: 1298, code: 'G13B', years: [2006, 2010], transmissions: ['5-Speed MT'] },
          { label: '1.2L K12M / K12N DualJet Petrol (82-89 bhp)', fuel: 'Petrol', cc: 1197, code: 'K12M / K12N', years: [2010, 2024], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.2L Z12E 3-Cyl Petrol (80 bhp)', fuel: 'Petrol', cc: 1197, code: 'Z12E', years: [2024, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.2L K12N / Z12E S-CNG', fuel: 'CNG', cc: 1197, code: 'K12N / Z12E', years: [2022, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.3L DDiS D13A Diesel (75 bhp)', fuel: 'Diesel', cc: 1248, code: 'D13A (Multijet)', years: [2007, 2020], transmissions: ['5-Speed MT', '5-Speed AMT'] }
        ]
      },
      {
        name: 'Dzire',
        years: [2008, 2026],
        engines: [
          { label: '1.3L G13B Petrol', fuel: 'Petrol', cc: 1298, code: 'G13B', years: [2008, 2010], transmissions: ['5-Speed MT'] },
          { label: '1.2L K12M / K12N DualJet Petrol', fuel: 'Petrol', cc: 1197, code: 'K12M / K12N', years: [2010, 2024], transmissions: ['5-Speed MT', '4-Speed AT', '5-Speed AMT'] },
          { label: '1.2L Z12E Petrol', fuel: 'Petrol', cc: 1197, code: 'Z12E', years: [2024, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.2L S-CNG', fuel: 'CNG', cc: 1197, code: 'K12N / Z12E', years: [2022, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.3L DDiS D13A Diesel', fuel: 'Diesel', cc: 1248, code: 'D13A', years: [2008, 2020], transmissions: ['5-Speed MT', '5-Speed AMT'] }
        ]
      },
      {
        name: 'Baleno',
        years: [2015, 2026],
        engines: [
          { label: '1.2L K12M / K12N DualJet Petrol', fuel: 'Petrol', cc: 1197, code: 'K12M / K12N', years: [2015, 2026], transmissions: ['5-Speed MT', 'CVT', '5-Speed AMT'] },
          { label: '1.0L K10C Boosterjet Turbo Petrol', fuel: 'Petrol', cc: 998, code: 'K10C', years: [2017, 2020], transmissions: ['5-Speed MT'] },
          { label: '1.2L K12N S-CNG', fuel: 'CNG', cc: 1197, code: 'K12N', years: [2022, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.3L DDiS D13A Diesel', fuel: 'Diesel', cc: 1248, code: 'D13A', years: [2015, 2020], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Brezza',
        years: [2016, 2026],
        engines: [
          { label: '1.3L DDiS 200 Diesel (Vitara Brezza)', fuel: 'Diesel', cc: 1248, code: 'D13A', years: [2016, 2020], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.5L K15B / K15C Smart Hybrid Petrol', fuel: 'Petrol', cc: 1462, code: 'K15B / K15C', years: [2020, 2026], transmissions: ['5-Speed MT', '4-Speed AT', '6-Speed AT'] },
          { label: '1.5L K15C S-CNG', fuel: 'CNG', cc: 1462, code: 'K15C', years: [2023, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Wagon R',
        years: [2006, 2026],
        engines: [
          { label: '1.1L F10D Petrol', fuel: 'Petrol', cc: 1061, code: 'F10D', years: [2006, 2010], transmissions: ['5-Speed MT'] },
          { label: '1.0L K10B / K10C Petrol', fuel: 'Petrol', cc: 998, code: 'K10B / K10C', years: [2010, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.2L K12M / K12N Petrol', fuel: 'Petrol', cc: 1197, code: 'K12M / K12N', years: [2019, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.0L K10B / K10C S-CNG', fuel: 'CNG', cc: 998, code: 'K10B / K10C', years: [2010, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Alto / Alto K10 / Alto 800',
        years: [2006, 2026],
        engines: [
          { label: '0.8L F8D Petrol', fuel: 'Petrol', cc: 796, code: 'F8D', years: [2006, 2023], transmissions: ['5-Speed MT'] },
          { label: '0.8L F8D S-CNG', fuel: 'CNG', cc: 796, code: 'F8D', years: [2013, 2023], transmissions: ['5-Speed MT'] },
          { label: '1.0L K10B / K10C Petrol', fuel: 'Petrol', cc: 998, code: 'K10B / K10C', years: [2010, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.0L K10C S-CNG', fuel: 'CNG', cc: 998, code: 'K10C', years: [2022, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Ertiga',
        years: [2012, 2026],
        engines: [
          { label: '1.4L K14B Petrol', fuel: 'Petrol', cc: 1373, code: 'K14B', years: [2012, 2018], transmissions: ['5-Speed MT', '4-Speed AT'] },
          { label: '1.5L K15B / K15C Smart Hybrid Petrol', fuel: 'Petrol', cc: 1462, code: 'K15B / K15C', years: [2018, 2026], transmissions: ['5-Speed MT', '4-Speed AT', '6-Speed AT'] },
          { label: '1.5L K15B / K15C S-CNG', fuel: 'CNG', cc: 1462, code: 'K15B / K15C', years: [2019, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.3L DDiS D13A Diesel', fuel: 'Diesel', cc: 1248, code: 'D13A', years: [2012, 2019], transmissions: ['5-Speed MT'] },
          { label: '1.5L DDiS 225 E15A Diesel', fuel: 'Diesel', cc: 1498, code: 'E15A', years: [2019, 2020], transmissions: ['6-Speed MT'] }
        ]
      },
      {
        name: 'Celerio',
        years: [2014, 2026],
        engines: [
          { label: '1.0L K10B / K10C Petrol', fuel: 'Petrol', cc: 998, code: 'K10B / K10C', years: [2014, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.0L K10B / K10C S-CNG', fuel: 'CNG', cc: 998, code: 'K10B / K10C', years: [2015, 2026], transmissions: ['5-Speed MT'] },
          { label: '0.8L DDiS 125 Diesel', fuel: 'Diesel', cc: 793, code: 'E08A', years: [2015, 2017], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Fronx',
        years: [2023, 2026],
        engines: [
          { label: '1.2L K12N DualJet Petrol', fuel: 'Petrol', cc: 1197, code: 'K12N', years: [2023, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.0L K10C Boosterjet Turbo Petrol', fuel: 'Petrol', cc: 998, code: 'K10C', years: [2023, 2026], transmissions: ['5-Speed MT', '6-Speed AT'] },
          { label: '1.2L K12N S-CNG', fuel: 'CNG', cc: 1197, code: 'K12N', years: [2023, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Grand Vitara',
        years: [2022, 2026],
        engines: [
          { label: '1.5L K15C Smart Hybrid Petrol', fuel: 'Petrol', cc: 1462, code: 'K15C', years: [2022, 2026], transmissions: ['5-Speed MT', '6-Speed AT'] },
          { label: '1.5L M15D Strong Hybrid (e-CVT)', fuel: 'Hybrid', cc: 1490, code: 'M15D', years: [2022, 2026], transmissions: ['e-CVT'] },
          { label: '1.5L K15C S-CNG', fuel: 'CNG', cc: 1462, code: 'K15C', years: [2023, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Ignis',
        years: [2017, 2026],
        engines: [
          { label: '1.2L K12M Petrol', fuel: 'Petrol', cc: 1197, code: 'K12M', years: [2017, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.3L DDiS D13A Diesel', fuel: 'Diesel', cc: 1248, code: 'D13A', years: [2017, 2019], transmissions: ['5-Speed MT', '5-Speed AMT'] }
        ]
      },
      {
        name: 'Ciaz',
        years: [2014, 2025],
        engines: [
          { label: '1.4L K14B Petrol', fuel: 'Petrol', cc: 1373, code: 'K14B', years: [2014, 2018], transmissions: ['5-Speed MT', '4-Speed AT'] },
          { label: '1.5L K15B Smart Hybrid Petrol', fuel: 'Petrol', cc: 1462, code: 'K15B', years: [2018, 2025], transmissions: ['5-Speed MT', '4-Speed AT'] },
          { label: '1.3L DDiS D13A Diesel', fuel: 'Diesel', cc: 1248, code: 'D13A', years: [2014, 2020], transmissions: ['5-Speed MT'] },
          { label: '1.5L DDiS 225 E15A Diesel', fuel: 'Diesel', cc: 1498, code: 'E15A', years: [2019, 2020], transmissions: ['6-Speed MT'] }
        ]
      },
      {
        name: 'XL6',
        years: [2019, 2026],
        engines: [
          { label: '1.5L K15B / K15C Smart Hybrid Petrol', fuel: 'Petrol', cc: 1462, code: 'K15B / K15C', years: [2019, 2026], transmissions: ['5-Speed MT', '4-Speed AT', '6-Speed AT'] },
          { label: '1.5L K15C S-CNG', fuel: 'CNG', cc: 1462, code: 'K15C', years: [2022, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'S-Presso',
        years: [2019, 2026],
        engines: [
          { label: '1.0L K10B / K10C Petrol', fuel: 'Petrol', cc: 998, code: 'K10B / K10C', years: [2019, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.0L S-CNG', fuel: 'CNG', cc: 998, code: 'K10B / K10C', years: [2020, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Jimny',
        years: [2023, 2026],
        engines: [
          { label: '1.5L K15B 4x4 Petrol', fuel: 'Petrol', cc: 1462, code: 'K15B', years: [2023, 2026], transmissions: ['5-Speed MT', '4-Speed AT'] }
        ]
      },
      {
        name: 'Invicto',
        years: [2023, 2026],
        engines: [
          { label: '2.0L M20A-FXS Strong Hybrid', fuel: 'Hybrid', cc: 1987, code: 'M20A-FXS', years: [2023, 2026], transmissions: ['e-CVT'] }
        ]
      },
      {
        name: 'Eeco',
        years: [2010, 2026],
        engines: [
          { label: '1.2L G12B Petrol', fuel: 'Petrol', cc: 1196, code: 'G12B', years: [2010, 2022], transmissions: ['5-Speed MT'] },
          { label: '1.2L K12N Petrol', fuel: 'Petrol', cc: 1197, code: 'K12N', years: [2022, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.2L S-CNG', fuel: 'CNG', cc: 1197, code: 'G12B / K12N', years: [2010, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Ritz',
        years: [2009, 2017],
        engines: [
          { label: '1.2L K12M Petrol', fuel: 'Petrol', cc: 1197, code: 'K12M', years: [2009, 2017], transmissions: ['5-Speed MT', '4-Speed AT'] },
          { label: '1.3L DDiS D13A Diesel', fuel: 'Diesel', cc: 1248, code: 'D13A', years: [2009, 2017], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'SX4',
        years: [2007, 2014],
        engines: [
          { label: '1.6L M16A Petrol', fuel: 'Petrol', cc: 1586, code: 'M16A', years: [2007, 2014], transmissions: ['5-Speed MT', '4-Speed AT'] },
          { label: '1.3L DDiS D13A Diesel', fuel: 'Diesel', cc: 1248, code: 'D13A', years: [2011, 2014], transmissions: ['5-Speed MT'] }
        ]
      }
    ]
  },
  {
    id: 'hyundai',
    brand: 'Hyundai',
    country: 'South Korea',
    logo: '🚙',
    models: [
      {
        name: 'Creta',
        years: [2015, 2026],
        engines: [
          { label: '1.6L Gamma Dual VTVT Petrol', fuel: 'Petrol', cc: 1591, code: 'G4FG', years: [2015, 2020], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.5L MPi Smartstream Petrol', fuel: 'Petrol', cc: 1497, code: 'G4FL', years: [2020, 2026], transmissions: ['6-Speed MT', 'IVT (CVT)'] },
          { label: '1.4L Kappa T-GDi Turbo Petrol', fuel: 'Petrol', cc: 1353, code: 'G4LD', years: [2020, 2023], transmissions: ['7-Speed DCT'] },
          { label: '1.5L T-GDi Turbo Petrol', fuel: 'Petrol', cc: 1482, code: 'G4LH', years: [2024, 2026], transmissions: ['7-Speed DCT'] },
          { label: '1.6L U2 CRDi Diesel', fuel: 'Diesel', cc: 1582, code: 'D4FB', years: [2015, 2020], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.4L U2 CRDi Diesel', fuel: 'Diesel', cc: 1396, code: 'D4FC', years: [2015, 2020], transmissions: ['6-Speed MT'] },
          { label: '1.5L U2 CRDi VGT Diesel', fuel: 'Diesel', cc: 1493, code: 'D4FA', years: [2020, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] }
        ]
      },
      {
        name: 'i20 / Elite i20 / i20 N Line',
        years: [2008, 2026],
        engines: [
          { label: '1.2L Kappa / Kappa Dual VTVT Petrol', fuel: 'Petrol', cc: 1197, code: 'G4LA', years: [2008, 2026], transmissions: ['5-Speed MT', 'IVT (CVT)'] },
          { label: '1.4L Gamma Petrol', fuel: 'Petrol', cc: 1396, code: 'G4FA', years: [2010, 2018], transmissions: ['4-Speed AT'] },
          { label: '1.0L Kappa T-GDi Turbo Petrol', fuel: 'Petrol', cc: 998, code: 'G3LC', years: [2020, 2026], transmissions: ['6-Speed iMT', '6-Speed MT', '7-Speed DCT'] },
          { label: '1.4L U2 CRDi Diesel', fuel: 'Diesel', cc: 1396, code: 'D4FC', years: [2010, 2020], transmissions: ['6-Speed MT'] },
          { label: '1.5L U2 CRDi Diesel', fuel: 'Diesel', cc: 1493, code: 'D4FA', years: [2020, 2023], transmissions: ['6-Speed MT'] }
        ]
      },
      {
        name: 'Venue',
        years: [2019, 2026],
        engines: [
          { label: '1.2L Kappa Petrol', fuel: 'Petrol', cc: 1197, code: 'G4LA', years: [2019, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.0L Kappa T-GDi Turbo Petrol', fuel: 'Petrol', cc: 998, code: 'G3LC', years: [2019, 2026], transmissions: ['6-Speed MT', '6-Speed iMT', '7-Speed DCT'] },
          { label: '1.4L U2 CRDi Diesel', fuel: 'Diesel', cc: 1396, code: 'D4FC', years: [2019, 2020], transmissions: ['6-Speed MT'] },
          { label: '1.5L U2 CRDi Diesel', fuel: 'Diesel', cc: 1493, code: 'D4FA', years: [2020, 2026], transmissions: ['6-Speed MT'] }
        ]
      },
      {
        name: 'Grand i10 / Grand i10 Nios',
        years: [2013, 2026],
        engines: [
          { label: '1.2L Kappa Petrol', fuel: 'Petrol', cc: 1197, code: 'G4LA', years: [2013, 2026], transmissions: ['5-Speed MT', '4-Speed AT', '5-Speed AMT'] },
          { label: '1.0L Turbo GDi Petrol', fuel: 'Petrol', cc: 998, code: 'G3LC', years: [2020, 2022], transmissions: ['5-Speed MT'] },
          { label: '1.2L Kappa Bi-Fuel CNG', fuel: 'CNG', cc: 1197, code: 'G4LA', years: [2019, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.1L / 1.2L U2 CRDi Diesel', fuel: 'Diesel', cc: 1186, code: 'D3FA', years: [2013, 2022], transmissions: ['5-Speed MT', '5-Speed AMT'] }
        ]
      },
      {
        name: 'Verna',
        years: [2006, 2026],
        engines: [
          { label: '1.6L Gamma VTVT Petrol', fuel: 'Petrol', cc: 1591, code: 'G4FC / G4FG', years: [2006, 2020], transmissions: ['5-Speed MT', '6-Speed MT', '6-Speed AT'] },
          { label: '1.5L MPi Petrol', fuel: 'Petrol', cc: 1497, code: 'G4FL', years: [2020, 2026], transmissions: ['6-Speed MT', 'IVT (CVT)'] },
          { label: '1.5L T-GDi Turbo Petrol', fuel: 'Petrol', cc: 1482, code: 'G4LH', years: [2023, 2026], transmissions: ['6-Speed MT', '7-Speed DCT'] },
          { label: '1.6L U2 CRDi Diesel', fuel: 'Diesel', cc: 1582, code: 'D4FB', years: [2006, 2020], transmissions: ['5-Speed MT', '6-Speed MT', '6-Speed AT'] },
          { label: '1.5L U2 CRDi Diesel', fuel: 'Diesel', cc: 1493, code: 'D4FA', years: [2020, 2023], transmissions: ['6-Speed MT', '6-Speed AT'] }
        ]
      },
      {
        name: 'Aura',
        years: [2020, 2026],
        engines: [
          { label: '1.2L Kappa Petrol', fuel: 'Petrol', cc: 1197, code: 'G4LA', years: [2020, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.2L Kappa Bi-Fuel CNG', fuel: 'CNG', cc: 1197, code: 'G4LA', years: [2020, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.2L U2 CRDi Diesel', fuel: 'Diesel', cc: 1186, code: 'D3FA', years: [2020, 2022], transmissions: ['5-Speed MT', '5-Speed AMT'] }
        ]
      },
      {
        name: 'Exter',
        years: [2023, 2026],
        engines: [
          { label: '1.2L Kappa Petrol', fuel: 'Petrol', cc: 1197, code: 'G4LA', years: [2023, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.2L Kappa Hy-CNG Duo', fuel: 'CNG', cc: 1197, code: 'G4LA', years: [2023, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Alcazar',
        years: [2021, 2026],
        engines: [
          { label: '2.0L Nu MPi Petrol', fuel: 'Petrol', cc: 1999, code: 'G4NA', years: [2021, 2023], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.5L T-GDi Turbo Petrol', fuel: 'Petrol', cc: 1482, code: 'G4LH', years: [2023, 2026], transmissions: ['6-Speed MT', '7-Speed DCT'] },
          { label: '1.5L U2 CRDi Diesel', fuel: 'Diesel', cc: 1493, code: 'D4FA', years: [2021, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] }
        ]
      },
      {
        name: 'Tucson',
        years: [2016, 2026],
        engines: [
          { label: '2.0L Nu MPi Petrol', fuel: 'Petrol', cc: 1999, code: 'G4NA', years: [2016, 2026], transmissions: ['6-Speed AT'] },
          { label: '2.0L R CRDi Diesel', fuel: 'Diesel', cc: 1995, code: 'D4HA', years: [2016, 2026], transmissions: ['6-Speed AT', '8-Speed AT'] }
        ]
      },
      {
        name: 'Santro / Santro Xing',
        years: [2006, 2022],
        engines: [
          { label: '1.1L Epsilon eRLX Petrol', fuel: 'Petrol', cc: 1086, code: 'G4HG', years: [2006, 2022], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.1L Epsilon CNG', fuel: 'CNG', cc: 1086, code: 'G4HG', years: [2018, 2022], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'i10',
        years: [2007, 2017],
        engines: [
          { label: '1.1L iRDE2 Petrol', fuel: 'Petrol', cc: 1086, code: 'G4HG', years: [2007, 2017], transmissions: ['5-Speed MT'] },
          { label: '1.2L Kappa2 Petrol', fuel: 'Petrol', cc: 1197, code: 'G4LA', years: [2008, 2017], transmissions: ['5-Speed MT', '4-Speed AT'] }
        ]
      },
      {
        name: 'Eon',
        years: [2011, 2019],
        engines: [
          { label: '0.8L iRDE Petrol', fuel: 'Petrol', cc: 814, code: 'G3HA', years: [2011, 2019], transmissions: ['5-Speed MT'] },
          { label: '1.0L Kappa Petrol', fuel: 'Petrol', cc: 998, code: 'G3LA', years: [2014, 2019], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Ioniq 5',
        years: [2023, 2026],
        engines: [
          { label: '72.6 kWh Permanent Magnet Synchronous Motor (217 PS)', fuel: 'Electric', cc: 0, code: 'E-GMP EV', years: [2023, 2026], transmissions: ['Single-Speed Reduction'] }
        ]
      }
    ]
  },
  {
    id: 'tata',
    brand: 'Tata Motors',
    country: 'India',
    logo: '🚘',
    models: [
      {
        name: 'Nexon',
        years: [2017, 2026],
        engines: [
          { label: '1.2L Revotron Turbo Petrol (120 PS)', fuel: 'Petrol', cc: 1199, code: 'Revotron 1.2T', years: [2017, 2026], transmissions: ['6-Speed MT', '6-Speed AMT', '7-Speed DCA'] },
          { label: '1.2L iCNG Turbo', fuel: 'CNG', cc: 1199, code: 'Revotron iCNG', years: [2024, 2026], transmissions: ['6-Speed MT'] },
          { label: '1.5L Revotorq Diesel (110-115 PS)', fuel: 'Diesel', cc: 1497, code: 'Revotorq 1.5', years: [2017, 2026], transmissions: ['6-Speed MT', '6-Speed AMT'] }
        ]
      },
      {
        name: 'Nexon EV',
        years: [2020, 2026],
        engines: [
          { label: '30.2 kWh / 40.5 kWh / 45 kWh Ziptron EV', fuel: 'Electric', cc: 0, code: 'Ziptron EV', years: [2020, 2026], transmissions: ['Single-Speed AT'] }
        ]
      },
      {
        name: 'Punch',
        years: [2021, 2026],
        engines: [
          { label: '1.2L Revotron Petrol (86-88 PS)', fuel: 'Petrol', cc: 1199, code: 'Revotron 1.2', years: [2021, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.2L iCNG Twin-Cylinder', fuel: 'CNG', cc: 1199, code: 'Revotron iCNG', years: [2023, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Punch EV',
        years: [2024, 2026],
        engines: [
          { label: '25 kWh / 35 kWh acti.ev Electric', fuel: 'Electric', cc: 0, code: 'acti.ev', years: [2024, 2026], transmissions: ['Single-Speed AT'] }
        ]
      },
      {
        name: 'Tiago',
        years: [2016, 2026],
        engines: [
          { label: '1.2L Revotron Petrol (86 PS)', fuel: 'Petrol', cc: 1199, code: 'Revotron 1.2', years: [2016, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.2L iCNG', fuel: 'CNG', cc: 1199, code: 'Revotron iCNG', years: [2022, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.05L Revotorq Diesel (70 PS)', fuel: 'Diesel', cc: 1047, code: 'Revotorq 1.05', years: [2016, 2020], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Tiago EV',
        years: [2023, 2026],
        engines: [
          { label: '19.2 kWh / 24 kWh Ziptron EV', fuel: 'Electric', cc: 0, code: 'Ziptron EV', years: [2023, 2026], transmissions: ['Single-Speed AT'] }
        ]
      },
      {
        name: 'Tigor',
        years: [2017, 2026],
        engines: [
          { label: '1.2L Revotron Petrol', fuel: 'Petrol', cc: 1199, code: 'Revotron 1.2', years: [2017, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.2L iCNG', fuel: 'CNG', cc: 1199, code: 'Revotron iCNG', years: [2022, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.05L Revotorq Diesel', fuel: 'Diesel', cc: 1047, code: 'Revotorq 1.05', years: [2017, 2020], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Altroz',
        years: [2020, 2026],
        engines: [
          { label: '1.2L Revotron NA Petrol', fuel: 'Petrol', cc: 1199, code: 'Revotron 1.2', years: [2020, 2026], transmissions: ['5-Speed MT', '6-Speed DCA'] },
          { label: '1.2L iTurbo / Racer Turbo Petrol', fuel: 'Petrol', cc: 1199, code: 'Revotron 1.2T', years: [2021, 2026], transmissions: ['5-Speed MT', '6-Speed MT'] },
          { label: '1.2L iCNG Twin-Cylinder', fuel: 'CNG', cc: 1199, code: 'Revotron iCNG', years: [2023, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.5L Revotorq Diesel', fuel: 'Diesel', cc: 1497, code: 'Revotorq 1.5', years: [2020, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Harrier',
        years: [2019, 2026],
        engines: [
          { label: '2.0L Kryotec Diesel (140-170 PS)', fuel: 'Diesel', cc: 1956, code: 'Kryotec 2.0 (Multijet II)', years: [2019, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] }
        ]
      },
      {
        name: 'Safari',
        years: [2006, 2026],
        engines: [
          { label: '2.2L DICOR / Varicor 400 Diesel (Storme)', fuel: 'Diesel', cc: 2179, code: '2.2L DICOR/Varicor', years: [2007, 2019], transmissions: ['5-Speed MT', '6-Speed MT'] },
          { label: '2.0L Kryotec Diesel (170 PS)', fuel: 'Diesel', cc: 1956, code: 'Kryotec 2.0', years: [2021, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] }
        ]
      },
      {
        name: 'Curvv / Curvv EV',
        years: [2024, 2026],
        engines: [
          { label: '1.2L Revotron / Hyperion GDi Turbo Petrol', fuel: 'Petrol', cc: 1199, code: 'Hyperion 1.2 / Revotron', years: [2024, 2026], transmissions: ['6-Speed MT', '7-Speed DCA'] },
          { label: '1.5L Kryojet Diesel', fuel: 'Diesel', cc: 1497, code: 'Kryojet 1.5', years: [2024, 2026], transmissions: ['6-Speed MT', '7-Speed DCA'] },
          { label: '45 kWh / 55 kWh acti.ev Electric', fuel: 'Electric', cc: 0, code: 'acti.ev', years: [2024, 2026], transmissions: ['Single-Speed AT'] }
        ]
      },
      {
        name: 'Indica / Indica Vista',
        years: [2006, 2015],
        engines: [
          { label: '1.2L Safire Petrol', fuel: 'Petrol', cc: 1172, code: 'Safire 1.2', years: [2008, 2015], transmissions: ['5-Speed MT'] },
          { label: '1.4L TDI / 1.3L Quadrajet Diesel', fuel: 'Diesel', cc: 1248, code: 'Quadrajet 1.3 / 475 IDI', years: [2006, 2015], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Zest / Bolt',
        years: [2014, 2019],
        engines: [
          { label: '1.2L Revotron Turbo Petrol', fuel: 'Petrol', cc: 1193, code: 'Revotron 1.2T', years: [2014, 2019], transmissions: ['5-Speed MT'] },
          { label: '1.3L Quadrajet Diesel', fuel: 'Diesel', cc: 1248, code: 'Quadrajet 1.3', years: [2014, 2019], transmissions: ['5-Speed MT', '5-Speed AMT'] }
        ]
      },
      {
        name: 'Hexa',
        years: [2017, 2020],
        engines: [
          { label: '2.2L Varicor 320 / 400 Diesel', fuel: 'Diesel', cc: 2179, code: 'Varicor 2.2', years: [2017, 2020], transmissions: ['5-Speed MT', '6-Speed MT', '6-Speed AT'] }
        ]
      }
    ]
  },
  {
    id: 'mahindra',
    brand: 'Mahindra',
    country: 'India',
    logo: '🛻',
    models: [
      {
        name: 'Thar / Thar Roxx',
        years: [2010, 2026],
        engines: [
          { label: '2.5L CRDe / DI Diesel (1st Gen)', fuel: 'Diesel', cc: 2498, code: 'NEF CRDe', years: [2010, 2020], transmissions: ['5-Speed MT'] },
          { label: '2.0L mStallion TGDi Petrol', fuel: 'Petrol', cc: 1997, code: 'mStallion 2.0', years: [2020, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '2.2L mHawk CRDe Diesel', fuel: 'Diesel', cc: 2184, code: 'mHawk 2.2', years: [2020, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.5L D117 CRDe Diesel (RWD)', fuel: 'Diesel', cc: 1497, code: 'D117 mHawk', years: [2023, 2026], transmissions: ['6-Speed MT'] }
        ]
      },
      {
        name: 'Scorpio / Scorpio Classic / Scorpio-N',
        years: [2006, 2026],
        engines: [
          { label: '2.2L mHawk CRDe Diesel (120-175 PS)', fuel: 'Diesel', cc: 2184, code: 'mHawk 2.2', years: [2007, 2026], transmissions: ['5-Speed MT', '6-Speed MT', '6-Speed AT'] },
          { label: '2.6L CRDe Diesel', fuel: 'Diesel', cc: 2609, code: 'SZ2600 CRDe', years: [2006, 2009], transmissions: ['5-Speed MT'] },
          { label: '2.0L mStallion TGDi Petrol (Scorpio-N)', fuel: 'Petrol', cc: 1997, code: 'mStallion 2.0', years: [2022, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] }
        ]
      },
      {
        name: 'XUV700',
        years: [2021, 2026],
        engines: [
          { label: '2.0L mStallion TGDi Petrol (200 PS)', fuel: 'Petrol', cc: 1997, code: 'mStallion 2.0', years: [2021, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '2.2L mHawk Diesel (155 / 185 PS)', fuel: 'Diesel', cc: 2184, code: 'mHawk 2.2', years: [2021, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] }
        ]
      },
      {
        name: 'XUV300 / XUV 3XO',
        years: [2019, 2026],
        engines: [
          { label: '1.2L mStallion TCMPFi Turbo Petrol (110 PS)', fuel: 'Petrol', cc: 1197, code: '1.2L TCMPFi', years: [2019, 2026], transmissions: ['6-Speed MT', '6-Speed AMT', '6-Speed AT'] },
          { label: '1.2L mStallion TGDi Direct-Injection Petrol (130 PS)', fuel: 'Petrol', cc: 1197, code: '1.2L TGDi', years: [2022, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.5L D15 Turbo Diesel (117 PS)', fuel: 'Diesel', cc: 1497, code: 'D15', years: [2019, 2026], transmissions: ['6-Speed MT', '6-Speed AMT'] }
        ]
      },
      {
        name: 'Bolero / Bolero Neo',
        years: [2006, 2026],
        engines: [
          { label: '2.5L M2DiCR Diesel', fuel: 'Diesel', cc: 2523, code: 'M2DiCR', years: [2006, 2020], transmissions: ['5-Speed MT'] },
          { label: '1.5L mHawk75 / mHawk100 Diesel', fuel: 'Diesel', cc: 1493, code: 'mHawk D70 / D100', years: [2016, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'XUV500',
        years: [2011, 2021],
        engines: [
          { label: '2.2L mHawk Diesel (140 / 155 PS)', fuel: 'Diesel', cc: 2179, code: 'mHawk 2.2', years: [2011, 2021], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '2.2L G9 Petrol', fuel: 'Petrol', cc: 2179, code: 'mHawk G9', years: [2017, 2020], transmissions: ['6-Speed AT'] }
        ]
      },
      {
        name: 'XUV400 EV',
        years: [2023, 2026],
        engines: [
          { label: '34.5 kWh / 39.4 kWh Electric Motor (150 PS)', fuel: 'Electric', cc: 0, code: 'MESMA EV', years: [2023, 2026], transmissions: ['Single-Speed AT'] }
        ]
      },
      {
        name: 'Marazzo',
        years: [2018, 2024],
        engines: [
          { label: '1.5L D15 Diesel (123 PS)', fuel: 'Diesel', cc: 1497, code: 'D15', years: [2018, 2024], transmissions: ['6-Speed MT'] }
        ]
      }
    ]
  },
  {
    id: 'toyota',
    brand: 'Toyota',
    country: 'Japan',
    logo: '🚐',
    models: [
      {
        name: 'Fortuner',
        years: [2009, 2026],
        engines: [
          { label: '3.0L 1KD-FTV D-4D Diesel', fuel: 'Diesel', cc: 2982, code: '1KD-FTV', years: [2009, 2016], transmissions: ['5-Speed MT', '5-Speed AT'] },
          { label: '2.5L 2KD-FTV D-4D Diesel', fuel: 'Diesel', cc: 2494, code: '2KD-FTV', years: [2015, 2016], transmissions: ['5-Speed MT', '5-Speed AT'] },
          { label: '2.8L 1GD-FTV Diesel (204 PS)', fuel: 'Diesel', cc: 2755, code: '1GD-FTV', years: [2016, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '2.7L 2TR-FE Petrol (166 PS)', fuel: 'Petrol', cc: 2694, code: '2TR-FE', years: [2016, 2026], transmissions: ['5-Speed MT', '6-Speed AT'] }
        ]
      },
      {
        name: 'Innova / Innova Crysta',
        years: [2006, 2026],
        engines: [
          { label: '2.5L 2KD-FTV Diesel (Innova)', fuel: 'Diesel', cc: 2494, code: '2KD-FTV', years: [2006, 2016], transmissions: ['5-Speed MT'] },
          { label: '2.0L 1TR-FE Petrol (Innova)', fuel: 'Petrol', cc: 1998, code: '1TR-FE', years: [2006, 2015], transmissions: ['5-Speed MT'] },
          { label: '2.4L 2GD-FTV Diesel (Crysta)', fuel: 'Diesel', cc: 2393, code: '2GD-FTV', years: [2016, 2026], transmissions: ['5-Speed MT', '6-Speed AT'] },
          { label: '2.8L 1GD-FTV Diesel (Crysta AT)', fuel: 'Diesel', cc: 2755, code: '1GD-FTV', years: [2016, 2020], transmissions: ['6-Speed AT'] },
          { label: '2.7L 2TR-FE Petrol (Crysta)', fuel: 'Petrol', cc: 2694, code: '2TR-FE', years: [2016, 2022], transmissions: ['5-Speed MT', '6-Speed AT'] }
        ]
      },
      {
        name: 'Innova Hycross',
        years: [2022, 2026],
        engines: [
          { label: '2.0L M20A-FKS TNGA Petrol', fuel: 'Petrol', cc: 1987, code: 'M20A-FKS', years: [2022, 2026], transmissions: ['CVT'] },
          { label: '2.0L M20A-FXS Strong Hybrid', fuel: 'Hybrid', cc: 1987, code: 'M20A-FXS', years: [2022, 2026], transmissions: ['e-CVT'] }
        ]
      },
      {
        name: 'Glanza',
        years: [2019, 2026],
        engines: [
          { label: '1.2L K12M / K12N DualJet Petrol', fuel: 'Petrol', cc: 1197, code: 'K12M / K12N', years: [2019, 2026], transmissions: ['5-Speed MT', 'CVT', '5-Speed AMT'] },
          { label: '1.2L K12N E-CNG', fuel: 'CNG', cc: 1197, code: 'K12N', years: [2022, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Urban Cruiser Hyryder',
        years: [2022, 2026],
        engines: [
          { label: '1.5L K15C NeoDrive Mild Hybrid Petrol', fuel: 'Petrol', cc: 1462, code: 'K15C', years: [2022, 2026], transmissions: ['5-Speed MT', '6-Speed AT'] },
          { label: '1.5L M15D Strong Hybrid', fuel: 'Hybrid', cc: 1490, code: 'M15D', years: [2022, 2026], transmissions: ['e-CVT'] },
          { label: '1.5L K15C E-CNG', fuel: 'CNG', cc: 1462, code: 'K15C', years: [2023, 2026], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Etios / Etios Liva',
        years: [2010, 2020],
        engines: [
          { label: '1.5L 2NR-FE Petrol (Sedan)', fuel: 'Petrol', cc: 1496, code: '2NR-FE', years: [2010, 2020], transmissions: ['5-Speed MT'] },
          { label: '1.2L 3NR-FE Petrol (Liva)', fuel: 'Petrol', cc: 1197, code: '3NR-FE', years: [2011, 2020], transmissions: ['5-Speed MT'] },
          { label: '1.4L 1ND-TV D-4D Diesel', fuel: 'Diesel', cc: 1364, code: '1ND-TV', years: [2011, 2020], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Corolla Altis',
        years: [2008, 2020],
        engines: [
          { label: '1.8L 2ZR-FE Dual VVT-i Petrol', fuel: 'Petrol', cc: 1798, code: '2ZR-FE', years: [2008, 2020], transmissions: ['6-Speed MT', '7-Speed CVT'] },
          { label: '1.4L 1ND-TV D-4D Diesel', fuel: 'Diesel', cc: 1364, code: '1ND-TV', years: [2010, 2020], transmissions: ['6-Speed MT'] }
        ]
      }
    ]
  },
  {
    id: 'kia',
    brand: 'Kia',
    country: 'South Korea',
    logo: '⚡',
    models: [
      {
        name: 'Seltos',
        years: [2019, 2026],
        engines: [
          { label: '1.5L Smartstream G1.5 MPi Petrol', fuel: 'Petrol', cc: 1497, code: 'G4FL', years: [2019, 2026], transmissions: ['6-Speed MT', 'IVT (CVT)'] },
          { label: '1.4L T-GDi Turbo Petrol', fuel: 'Petrol', cc: 1353, code: 'G4LD', years: [2019, 2023], transmissions: ['6-Speed MT', '7-Speed DCT'] },
          { label: '1.5L T-GDi Turbo Petrol', fuel: 'Petrol', cc: 1482, code: 'G4LH', years: [2023, 2026], transmissions: ['6-Speed iMT', '7-Speed DCT'] },
          { label: '1.5L CRDi VGT Diesel', fuel: 'Diesel', cc: 1493, code: 'D4FA', years: [2019, 2026], transmissions: ['6-Speed MT', '6-Speed iMT', '6-Speed AT'] }
        ]
      },
      {
        name: 'Sonet',
        years: [2020, 2026],
        engines: [
          { label: '1.2L Smartstream Petrol', fuel: 'Petrol', cc: 1197, code: 'G4LA', years: [2020, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.0L T-GDi Turbo Petrol', fuel: 'Petrol', cc: 998, code: 'G3LC', years: [2020, 2026], transmissions: ['6-Speed iMT', '7-Speed DCT'] },
          { label: '1.5L CRDi Diesel', fuel: 'Diesel', cc: 1493, code: 'D4FA', years: [2020, 2026], transmissions: ['6-Speed MT', '6-Speed iMT', '6-Speed AT'] }
        ]
      },
      {
        name: 'Carens',
        years: [2022, 2026],
        engines: [
          { label: '1.5L Smartstream MPi Petrol', fuel: 'Petrol', cc: 1497, code: 'G4FL', years: [2022, 2026], transmissions: ['6-Speed MT'] },
          { label: '1.4L T-GDi Turbo Petrol', fuel: 'Petrol', cc: 1353, code: 'G4LD', years: [2022, 2023], transmissions: ['6-Speed MT', '7-Speed DCT'] },
          { label: '1.5L T-GDi Turbo Petrol', fuel: 'Petrol', cc: 1482, code: 'G4LH', years: [2023, 2026], transmissions: ['6-Speed iMT', '7-Speed DCT'] },
          { label: '1.5L CRDi VGT Diesel', fuel: 'Diesel', cc: 1493, code: 'D4FA', years: [2022, 2026], transmissions: ['6-Speed MT', '6-Speed iMT', '6-Speed AT'] }
        ]
      },
      {
        name: 'Carnival',
        years: [2020, 2026],
        engines: [
          { label: '2.2L Smartstream CRDi Diesel (200 PS)', fuel: 'Diesel', cc: 2151, code: 'D4HE', years: [2020, 2026], transmissions: ['8-Speed AT'] }
        ]
      },
      {
        name: 'EV6',
        years: [2022, 2026],
        engines: [
          { label: '77.4 kWh E-GMP Electric (RWD / AWD)', fuel: 'Electric', cc: 0, code: 'E-GMP EV', years: [2022, 2026], transmissions: ['Single-Speed AT'] }
        ]
      }
    ]
  },
  {
    id: 'honda',
    brand: 'Honda',
    country: 'Japan',
    logo: '🏎️',
    models: [
      {
        name: 'City',
        years: [2006, 2026],
        engines: [
          { label: '1.5L i-DSI / VTEC Petrol (ZX)', fuel: 'Petrol', cc: 1497, code: 'L15A', years: [2006, 2008], transmissions: ['5-Speed MT', 'CVT'] },
          { label: '1.5L i-VTEC Petrol (3rd / 4th / 5th Gen)', fuel: 'Petrol', cc: 1498, code: 'L15A7 / L15Z1 / L15ZF', years: [2008, 2026], transmissions: ['5-Speed MT', '6-Speed MT', '5-Speed AT', 'CVT'] },
          { label: '1.5L i-DTEC Diesel', fuel: 'Diesel', cc: 1498, code: 'N15A1', years: [2014, 2023], transmissions: ['6-Speed MT'] },
          { label: '1.5L e:HEV Strong Hybrid', fuel: 'Hybrid', cc: 1498, code: 'LEB-H5', years: [2022, 2026], transmissions: ['e-CVT'] }
        ]
      },
      {
        name: 'Amaze',
        years: [2013, 2026],
        engines: [
          { label: '1.2L i-VTEC Petrol (90 PS)', fuel: 'Petrol', cc: 1199, code: 'L12B', years: [2013, 2026], transmissions: ['5-Speed MT', 'CVT'] },
          { label: '1.5L i-DTEC Diesel (100 PS)', fuel: 'Diesel', cc: 1498, code: 'N15A1', years: [2013, 2023], transmissions: ['5-Speed MT', 'CVT'] }
        ]
      },
      {
        name: 'Elevate',
        years: [2023, 2026],
        engines: [
          { label: '1.5L DOHC i-VTEC Petrol (121 PS)', fuel: 'Petrol', cc: 1498, code: 'L15ZF', years: [2023, 2026], transmissions: ['6-Speed MT', 'CVT'] }
        ]
      },
      {
        name: 'Jazz',
        years: [2009, 2023],
        engines: [
          { label: '1.2L i-VTEC Petrol', fuel: 'Petrol', cc: 1199, code: 'L12B', years: [2009, 2023], transmissions: ['5-Speed MT', 'CVT'] },
          { label: '1.5L i-DTEC Diesel', fuel: 'Diesel', cc: 1498, code: 'N15A1', years: [2015, 2020], transmissions: ['6-Speed MT'] }
        ]
      },
      {
        name: 'WR-V',
        years: [2017, 2023],
        engines: [
          { label: '1.2L i-VTEC Petrol', fuel: 'Petrol', cc: 1199, code: 'L12B', years: [2017, 2023], transmissions: ['5-Speed MT'] },
          { label: '1.5L i-DTEC Diesel', fuel: 'Diesel', cc: 1498, code: 'N15A1', years: [2017, 2023], transmissions: ['6-Speed MT'] }
        ]
      },
      {
        name: 'Civic',
        years: [2006, 2021],
        engines: [
          { label: '1.8L i-VTEC Petrol', fuel: 'Petrol', cc: 1799, code: 'R18A1', years: [2006, 2021], transmissions: ['5-Speed MT', '5-Speed AT', 'CVT'] },
          { label: '1.6L i-DTEC Diesel', fuel: 'Diesel', cc: 1597, code: 'N16A1', years: [2019, 2021], transmissions: ['6-Speed MT'] }
        ]
      }
    ]
  },
  {
    id: 'volkswagen',
    brand: 'Volkswagen',
    country: 'Germany',
    logo: '🇩🇪',
    models: [
      {
        name: 'Polo',
        years: [2010, 2022],
        engines: [
          { label: '1.2L MPI / 1.0L MPI Petrol', fuel: 'Petrol', cc: 1198, code: 'CGPA / CHYB', years: [2010, 2022], transmissions: ['5-Speed MT'] },
          { label: '1.2L TSI Turbo Petrol', fuel: 'Petrol', cc: 1197, code: 'CBZB', years: [2013, 2020], transmissions: ['7-Speed DSG'] },
          { label: '1.0L TSI Turbo Petrol', fuel: 'Petrol', cc: 999, code: 'DKLA', years: [2020, 2022], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.2L TDI / 1.5L TDI Diesel', fuel: 'Diesel', cc: 1498, code: 'CFWA / CWXA', years: [2010, 2020], transmissions: ['5-Speed MT', '7-Speed DSG'] }
        ]
      },
      {
        name: 'Vento',
        years: [2010, 2022],
        engines: [
          { label: '1.6L MPI Petrol', fuel: 'Petrol', cc: 1598, code: 'CLSA', years: [2010, 2020], transmissions: ['5-Speed MT', '6-Speed AT'] },
          { label: '1.2L TSI / 1.0L TSI Turbo Petrol', fuel: 'Petrol', cc: 999, code: 'CBZB / DKLA', years: [2013, 2022], transmissions: ['6-Speed MT', '6-Speed AT', '7-Speed DSG'] },
          { label: '1.6L TDI / 1.5L TDI Diesel', fuel: 'Diesel', cc: 1498, code: 'CLNA / CWXC', years: [2010, 2020], transmissions: ['5-Speed MT', '7-Speed DSG'] }
        ]
      },
      {
        name: 'Virtus',
        years: [2022, 2026],
        engines: [
          { label: '1.0L TSI Petrol (115 PS)', fuel: 'Petrol', cc: 999, code: 'EA211 1.0 TSI', years: [2022, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.5L TSI EVO Petrol (150 PS)', fuel: 'Petrol', cc: 1498, code: 'DADA / EA211 EVO', years: [2022, 2026], transmissions: ['6-Speed MT', '7-Speed DSG'] }
        ]
      },
      {
        name: 'Taigun',
        years: [2021, 2026],
        engines: [
          { label: '1.0L TSI Petrol (115 PS)', fuel: 'Petrol', cc: 999, code: 'EA211 1.0 TSI', years: [2021, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.5L TSI EVO Petrol (150 PS)', fuel: 'Petrol', cc: 1498, code: 'DADA / EA211 EVO', years: [2021, 2026], transmissions: ['6-Speed MT', '7-Speed DSG'] }
        ]
      },
      {
        name: 'Tiguan',
        years: [2017, 2026],
        engines: [
          { label: '2.0L TDI Diesel', fuel: 'Diesel', cc: 1968, code: 'EA288', years: [2017, 2020], transmissions: ['7-Speed DSG'] },
          { label: '2.0L TSI Turbo Petrol (190 PS)', fuel: 'Petrol', cc: 1984, code: 'EA888', years: [2021, 2026], transmissions: ['7-Speed DSG'] }
        ]
      }
    ]
  },
  {
    id: 'skoda',
    brand: 'Skoda',
    country: 'Czech Republic',
    logo: '🛡️',
    models: [
      {
        name: 'Rapid',
        years: [2011, 2021],
        engines: [
          { label: '1.6L MPI Petrol', fuel: 'Petrol', cc: 1598, code: 'CLSA', years: [2011, 2020], transmissions: ['5-Speed MT', '6-Speed AT'] },
          { label: '1.0L TSI Turbo Petrol', fuel: 'Petrol', cc: 999, code: 'DKLA', years: [2020, 2021], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.6L TDI / 1.5L TDI Diesel', fuel: 'Diesel', cc: 1498, code: 'CLNA / CWXC', years: [2011, 2020], transmissions: ['5-Speed MT', '7-Speed DSG'] }
        ]
      },
      {
        name: 'Slavia',
        years: [2022, 2026],
        engines: [
          { label: '1.0L TSI Petrol (115 PS)', fuel: 'Petrol', cc: 999, code: 'EA211 1.0 TSI', years: [2022, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.5L TSI EVO Petrol (150 PS)', fuel: 'Petrol', cc: 1498, code: 'EA211 EVO', years: [2022, 2026], transmissions: ['6-Speed MT', '7-Speed DSG'] }
        ]
      },
      {
        name: 'Kushaq',
        years: [2021, 2026],
        engines: [
          { label: '1.0L TSI Petrol (115 PS)', fuel: 'Petrol', cc: 999, code: 'EA211 1.0 TSI', years: [2021, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '1.5L TSI EVO Petrol (150 PS)', fuel: 'Petrol', cc: 1498, code: 'EA211 EVO', years: [2021, 2026], transmissions: ['6-Speed MT', '7-Speed DSG'] }
        ]
      },
      {
        name: 'Octavia / Laura',
        years: [2006, 2024],
        engines: [
          { label: '1.8L TSI / 1.4L TSI / 2.0L TSI Petrol', fuel: 'Petrol', cc: 1984, code: 'EA888', years: [2009, 2024], transmissions: ['6-Speed MT', '7-Speed DSG'] },
          { label: '1.9L TDI / 2.0L TDI Diesel', fuel: 'Diesel', cc: 1968, code: 'EA189 / EA288', years: [2006, 2020], transmissions: ['5-Speed MT', '6-Speed MT', '6-Speed DSG'] }
        ]
      },
      {
        name: 'Superb / Kodiaq',
        years: [2009, 2026],
        engines: [
          { label: '1.8L TSI / 2.0L TSI Turbo Petrol', fuel: 'Petrol', cc: 1984, code: 'EA888', years: [2009, 2026], transmissions: ['7-Speed DSG'] },
          { label: '2.0L TDI Diesel', fuel: 'Diesel', cc: 1968, code: 'EA288', years: [2009, 2020], transmissions: ['6-Speed DSG', '7-Speed DSG'] }
        ]
      }
    ]
  },
  {
    id: 'renault',
    brand: 'Renault',
    country: 'France',
    logo: '🔷',
    models: [
      {
        name: 'Kwid',
        years: [2015, 2026],
        engines: [
          { label: '0.8L SCe Petrol (54 PS)', fuel: 'Petrol', cc: 799, code: 'B4A', years: [2015, 2023], transmissions: ['5-Speed MT'] },
          { label: '1.0L SCe Petrol (68 PS)', fuel: 'Petrol', cc: 999, code: 'B4D', years: [2016, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] }
        ]
      },
      {
        name: 'Triber',
        years: [2019, 2026],
        engines: [
          { label: '1.0L Energy SCe Petrol (72 PS)', fuel: 'Petrol', cc: 999, code: 'B4D', years: [2019, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] }
        ]
      },
      {
        name: 'Kiger',
        years: [2021, 2026],
        engines: [
          { label: '1.0L Energy NA Petrol (72 PS)', fuel: 'Petrol', cc: 999, code: 'B4D', years: [2021, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.0L HRA0 Turbo Petrol (100 PS)', fuel: 'Petrol', cc: 999, code: 'HRA0', years: [2021, 2026], transmissions: ['5-Speed MT', 'CVT'] }
        ]
      },
      {
        name: 'Duster',
        years: [2012, 2022],
        engines: [
          { label: '1.6L K4M / 1.5L H4K Petrol', fuel: 'Petrol', cc: 1498, code: 'K4M / H4K', years: [2012, 2022], transmissions: ['5-Speed MT', 'CVT'] },
          { label: '1.3L Turbo Petrol (156 PS)', fuel: 'Petrol', cc: 1330, code: 'HR13DDT', years: [2020, 2022], transmissions: ['6-Speed MT', 'CVT'] },
          { label: '1.5L K9K dCi Diesel (85 / 110 PS)', fuel: 'Diesel', cc: 1461, code: 'K9K', years: [2012, 2020], transmissions: ['5-Speed MT', '6-Speed MT', '6-Speed AMT'] }
        ]
      }
    ]
  },
  {
    id: 'nissan',
    brand: 'Nissan',
    country: 'Japan',
    logo: '🔘',
    models: [
      {
        name: 'Magnite',
        years: [2020, 2026],
        engines: [
          { label: '1.0L B4D NA Petrol (72 PS)', fuel: 'Petrol', cc: 999, code: 'B4D', years: [2020, 2026], transmissions: ['5-Speed MT', '5-Speed AMT'] },
          { label: '1.0L HRA0 Turbo Petrol (100 PS)', fuel: 'Petrol', cc: 999, code: 'HRA0', years: [2020, 2026], transmissions: ['5-Speed MT', 'CVT'] }
        ]
      },
      {
        name: 'Micra / Sunny',
        years: [2010, 2020],
        engines: [
          { label: '1.2L HR12DE / 1.5L HR15DE Petrol', fuel: 'Petrol', cc: 1498, code: 'HR12DE / HR15DE', years: [2010, 2020], transmissions: ['5-Speed MT', 'CVT'] },
          { label: '1.5L K9K dCi Diesel', fuel: 'Diesel', cc: 1461, code: 'K9K', years: [2010, 2020], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Terrano / Kicks',
        years: [2013, 2023],
        engines: [
          { label: '1.6L / 1.5L Petrol & 1.3L Turbo Petrol', fuel: 'Petrol', cc: 1498, code: 'H4K / HR13DDT', years: [2013, 2023], transmissions: ['5-Speed MT', '6-Speed MT', 'CVT'] },
          { label: '1.5L K9K dCi Diesel', fuel: 'Diesel', cc: 1461, code: 'K9K', years: [2013, 2020], transmissions: ['5-Speed MT', '6-Speed MT', '6-Speed AMT'] }
        ]
      }
    ]
  },
  {
    id: 'ford',
    brand: 'Ford',
    country: 'USA',
    logo: '🔵',
    models: [
      {
        name: 'EcoSport',
        years: [2013, 2021],
        engines: [
          { label: '1.5L Ti-VCT / Dragon Petrol', fuel: 'Petrol', cc: 1496, code: '1.5L Dragon / Sigma', years: [2013, 2021], transmissions: ['5-Speed MT', '6-Speed AT'] },
          { label: '1.0L EcoBoost Turbo Petrol', fuel: 'Petrol', cc: 999, code: '1.0L Fox EcoBoost', years: [2013, 2020], transmissions: ['5-Speed MT', '6-Speed MT'] },
          { label: '1.5L TDCi Diesel (100 PS)', fuel: 'Diesel', cc: 1498, code: 'DV5 / Duratorq', years: [2013, 2021], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Figo / Aspire / Freestyle',
        years: [2010, 2021],
        engines: [
          { label: '1.2L Duratec / Dragon Ti-VCT Petrol', fuel: 'Petrol', cc: 1194, code: '1.2L Dragon', years: [2010, 2021], transmissions: ['5-Speed MT'] },
          { label: '1.5L Ti-VCT Petrol AT', fuel: 'Petrol', cc: 1496, code: '1.5L Dragon', years: [2015, 2021], transmissions: ['6-Speed AT'] },
          { label: '1.4L / 1.5L TDCi Diesel', fuel: 'Diesel', cc: 1498, code: 'Duratorq TDCi', years: [2010, 2021], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Endeavour',
        years: [2006, 2021],
        engines: [
          { label: '2.5L / 3.0L TDCi Diesel (Gen 1)', fuel: 'Diesel', cc: 2953, code: 'WLAT / WEAT', years: [2006, 2015], transmissions: ['5-Speed MT', '5-Speed AT'] },
          { label: '2.2L / 3.2L / 2.0L EcoBlue TDCi Diesel', fuel: 'Diesel', cc: 1996, code: 'Puma / Panther', years: [2016, 2021], transmissions: ['6-Speed AT', '10-Speed AT'] }
        ]
      }
    ]
  },
  {
    id: 'chevrolet',
    brand: 'Chevrolet',
    country: 'USA',
    logo: '➕',
    models: [
      {
        name: 'Beat / Spark',
        years: [2007, 2017],
        engines: [
          { label: '1.0L / 1.2L S-TEC II Petrol', fuel: 'Petrol', cc: 1199, code: 'B12D1 / S-TEC', years: [2007, 2017], transmissions: ['5-Speed MT'] },
          { label: '1.0L XSDE SMARTECH Diesel (Beat)', fuel: 'Diesel', cc: 936, code: 'XSDE 1.0', years: [2011, 2017], transmissions: ['5-Speed MT'] }
        ]
      },
      {
        name: 'Cruze',
        years: [2009, 2017],
        engines: [
          { label: '2.0L VCDi Diesel (150-166 PS)', fuel: 'Diesel', cc: 1998, code: 'Z20S1 / Z20D1', years: [2009, 2017], transmissions: ['5-Speed MT', '6-Speed MT', '6-Speed AT'] }
        ]
      },
      {
        name: 'Tavera / Sail / Enjoy',
        years: [2006, 2017],
        engines: [
          { label: '1.2L Petrol (Sail) / 1.4L Petrol (Enjoy)', fuel: 'Petrol', cc: 1199, code: 'SMARTECH', years: [2012, 2017], transmissions: ['5-Speed MT'] },
          { label: '2.5L / 2.0L TCDi (Tavera) & 1.3L SDE (Sail/Enjoy) Diesel', fuel: 'Diesel', cc: 1248, code: 'SDE / 4JA1', years: [2006, 2017], transmissions: ['5-Speed MT'] }
        ]
      }
    ]
  },
  {
    id: 'mg',
    brand: 'MG Motor',
    country: 'UK / China',
    logo: '🛑',
    models: [
      {
        name: 'Hector / Hector Plus',
        years: [2019, 2026],
        engines: [
          { label: '1.5L Turbo Petrol / Hybrid (143 PS)', fuel: 'Petrol', cc: 1451, code: 'N15T', years: [2019, 2026], transmissions: ['6-Speed MT', 'DCT', 'CVT'] },
          { label: '2.0L Multijet II Diesel (170 PS)', fuel: 'Diesel', cc: 1956, code: 'FCA 2.0L', years: [2019, 2026], transmissions: ['6-Speed MT'] }
        ]
      },
      {
        name: 'Astor',
        years: [2021, 2026],
        engines: [
          { label: '1.5L VTi-Tech Petrol (110 PS)', fuel: 'Petrol', cc: 1498, code: '15S4C', years: [2021, 2026], transmissions: ['5-Speed MT', 'CVT'] },
          { label: '1.3L Brit Dynamic 220 Turbo Petrol (140 PS)', fuel: 'Petrol', cc: 1349, code: '13T', years: [2021, 2026], transmissions: ['6-Speed AT'] }
        ]
      },
      {
        name: 'ZS EV / Comet EV / Windsor EV',
        years: [2020, 2026],
        engines: [
          { label: '50.3 kWh Electric (ZS EV)', fuel: 'Electric', cc: 0, code: 'ZS EV', years: [2020, 2026], transmissions: ['Single-Speed AT'] },
          { label: '17.3 kWh (Comet EV) / 38 kWh (Windsor EV)', fuel: 'Electric', cc: 0, code: 'MG EV', years: [2023, 2026], transmissions: ['Single-Speed AT'] }
        ]
      },
      {
        name: 'Gloster',
        years: [2020, 2026],
        engines: [
          { label: '2.0L Turbo / Twin-Turbo Diesel', fuel: 'Diesel', cc: 1996, code: 'SC20M', years: [2020, 2026], transmissions: ['8-Speed AT'] }
        ]
      }
    ]
  },
  {
    id: 'jeep',
    brand: 'Jeep',
    country: 'USA',
    logo: '🏔️',
    models: [
      {
        name: 'Compass',
        years: [2017, 2026],
        engines: [
          { label: '1.4L MultiAir Turbo Petrol (163 PS)', fuel: 'Petrol', cc: 1368, code: '1.4 MultiAir', years: [2017, 2023], transmissions: ['6-Speed MT', '7-Speed DDCT'] },
          { label: '2.0L MultiJet II Diesel (170-173 PS)', fuel: 'Diesel', cc: 1956, code: '2.0 MultiJet II', years: [2017, 2026], transmissions: ['6-Speed MT', '9-Speed AT'] }
        ]
      },
      {
        name: 'Meridian',
        years: [2022, 2026],
        engines: [
          { label: '2.0L MultiJet II Diesel (170 PS)', fuel: 'Diesel', cc: 1956, code: '2.0 MultiJet II', years: [2022, 2026], transmissions: ['6-Speed MT', '9-Speed AT'] }
        ]
      }
    ]
  },
  {
    id: 'bmw',
    brand: 'BMW',
    country: 'Germany',
    logo: '🏁',
    models: [
      {
        name: '3 Series / 3 Series Gran Limousine',
        years: [2006, 2026],
        engines: [
          { label: '2.0L TwinPower Turbo Petrol (320i / 330i)', fuel: 'Petrol', cc: 1998, code: 'N20 / B48', years: [2006, 2026], transmissions: ['6-Speed AT', '8-Speed Steptronic'] },
          { label: '2.0L TwinPower Turbo Diesel (320d)', fuel: 'Diesel', cc: 1995, code: 'N47 / B47', years: [2007, 2026], transmissions: ['6-Speed AT', '8-Speed Steptronic'] }
        ]
      },
      {
        name: '5 Series / X1 / X3 / X5',
        years: [2006, 2026],
        engines: [
          { label: '2.0L / 3.0L TwinPower Turbo Petrol', fuel: 'Petrol', cc: 1998, code: 'B48 / B58', years: [2010, 2026], transmissions: ['8-Speed Steptronic', '7-Speed DCT'] },
          { label: '2.0L / 3.0L TwinPower Turbo Diesel (20d / 30d)', fuel: 'Diesel', cc: 1995, code: 'B47 / B57', years: [2007, 2026], transmissions: ['8-Speed Steptronic'] }
        ]
      }
    ]
  },
  {
    id: 'mercedes',
    brand: 'Mercedes-Benz',
    country: 'Germany',
    logo: '⭐',
    models: [
      {
        name: 'C-Class / E-Class / GLA / GLC',
        years: [2006, 2026],
        engines: [
          { label: '1.5L / 2.0L Turbo Petrol (C200 / E200 / GLC 300)', fuel: 'Petrol', cc: 1991, code: 'M274 / M264 / M254', years: [2008, 2026], transmissions: ['7G-Tronic', '9G-Tronic'] },
          { label: '2.0L / 2.1L CDI Diesel (220d / 300d)', fuel: 'Diesel', cc: 1950, code: 'OM651 / OM654', years: [2007, 2026], transmissions: ['7G-Tronic', '9G-Tronic'] }
        ]
      }
    ]
  },
  {
    id: 'audi',
    brand: 'Audi',
    country: 'Germany',
    logo: '⭕',
    models: [
      {
        name: 'A4 / A6 / Q3 / Q5 / Q7',
        years: [2008, 2026],
        engines: [
          { label: '1.8L / 2.0L / 3.0L TFSI Turbo Petrol', fuel: 'Petrol', cc: 1984, code: 'EA888 / EA839', years: [2008, 2026], transmissions: ['Multitronic', '7-Speed S tronic', '8-Speed Tiptronic'] },
          { label: '2.0L / 3.0L TDI Diesel', fuel: 'Diesel', cc: 1968, code: 'EA189 / EA288', years: [2008, 2020], transmissions: ['7-Speed S tronic', '8-Speed Tiptronic'] }
        ]
      }
    ]
  },
  {
    id: 'volvo',
    brand: 'Volvo',
    country: 'Sweden',
    logo: '🇸🇪',
    models: [
      {
        name: 'XC40 / XC60 / XC90 / S90',
        years: [2011, 2026],
        engines: [
          { label: '2.0L Drive-E Mild Hybrid Petrol (B4 / B5 / B6)', fuel: 'Hybrid', cc: 1969, code: 'B4204T', years: [2021, 2026], transmissions: ['8-Speed Geartronic'] },
          { label: '2.0L D4 / D5 Diesel', fuel: 'Diesel', cc: 1969, code: 'D4204T', years: [2011, 2020], transmissions: ['8-Speed Geartronic'] },
          { label: 'Pure Electric Recharge (XC40 / C40)', fuel: 'Electric', cc: 0, code: 'CMA EV', years: [2022, 2026], transmissions: ['Single-Speed AT'] }
        ]
      }
    ]
  },
  {
    id: 'citroen',
    brand: 'Citroen',
    country: 'France',
    logo: '🇫🇷',
    models: [
      {
        name: 'C3 / C3 Aircross / Basalt / eC3',
        years: [2022, 2026],
        engines: [
          { label: '1.2L PureTech 82 NA Petrol', fuel: 'Petrol', cc: 1198, code: 'EB2', years: [2022, 2026], transmissions: ['5-Speed MT'] },
          { label: '1.2L PureTech 110 Turbo Petrol', fuel: 'Petrol', cc: 1199, code: 'EB2DTS', years: [2022, 2026], transmissions: ['6-Speed MT', '6-Speed AT'] },
          { label: '29.2 kWh Electric (eC3)', fuel: 'Electric', cc: 0, code: 'eC3 EV', years: [2023, 2026], transmissions: ['Single-Speed AT'] }
        ]
      }
    ]
  }
];

/* ================= QUERY HELPERS ================= */
export function getVehicleBrands() {
  return VEHICLE_DATABASE.map(b => ({
    id: b.id,
    brand: b.brand,
    logo: b.logo,
    modelsCount: b.models.length,
    popularModels: b.models.slice(0, 4).map(m => m.name)
  }));
}

export function getModelsForBrand(brandName) {
  const b = VEHICLE_DATABASE.find(x => x.brand === brandName);
  return b ? b.models : [];
}

export function getYearsForModel(brandName, modelName) {
  const models = getModelsForBrand(brandName);
  const m = models.find(x => x.name === modelName);
  if (!m) return [];
  const [start, end] = m.years;
  const years = [];
  for (let y = end; y >= start; y--) years.push(y);
  return years;
}

export function getFuelsForModelYear(brandName, modelName, year) {
  const models = getModelsForBrand(brandName);
  const m = models.find(x => x.name === modelName);
  if (!m) return [];
  const yr = parseInt(year, 10);
  const matchingEngines = yr
    ? m.engines.filter(e => yr >= e.years[0] && yr <= e.years[1])
    : m.engines;
  return [...new Set(matchingEngines.map(e => e.fuel))];
}

export function getEnginesForSelection(brandName, modelName, year, fuel) {
  const models = getModelsForBrand(brandName);
  const m = models.find(x => x.name === modelName);
  if (!m) return [];
  const yr = parseInt(year, 10);
  return m.engines.filter(e => {
    const yrOk = !yr || (yr >= e.years[0] && yr <= e.years[1]);
    const fuelOk = !fuel || e.fuel === fuel;
    return yrOk && fuelOk;
  });
}
