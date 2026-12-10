var APP_DATA = {
  "scenes": [
    {
      "id": "0-palier",
      "name": "Palier (arrivée)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.171024421819628,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.171024421819628,
          "pitch": 0.6398772373170222,
          "rotation": 0,
          "target": "1-accueil"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-accueil",
      "name": "Espace d'accueil",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.4928010407133898,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.4928010407133898,
          "pitch": 0.36867060196370305,
          "rotation": 0,
          "target": "0-palier"
        },
        {
          "yaw": -1.7506657625699646,
          "pitch": 0.36604847774627125,
          "rotation": 0,
          "target": "2-salle-de-reunion"
        },
        {
          "yaw": -2.8858997501258465,
          "pitch": 0.3155160604201089,
          "rotation": 0,
          "target": "3-espace-central"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-salle-de-reunion",
      "name": "Salle de réunion",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.869903769243794,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.869903769243794,
          "pitch": 0.43775300964813263,
          "rotation": 0,
          "target": "1-accueil"
        },
        {
          "yaw": 2.05263813924367,
          "pitch": 0.45859473818672086,
          "rotation": 0,
          "target": "3-espace-central"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-espace-central",
      "name": "Espace central et cuisine",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -3.0543261909900767,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -3.0543261909900767,
          "pitch": 0.75,
          "rotation": 0,
          "target": "1-accueil"
        },
        {
          "yaw": 2.1055827645517833,
          "pitch": 0.4978470048129005,
          "rotation": 0,
          "target": "2-salle-de-reunion"
        },
        {
          "yaw": 0.746128255227576,
          "pitch": 0.7264933011426395,
          "rotation": 0,
          "target": "4-bureau-1"
        },
        {
          "yaw": -0.7853981633974483,
          "pitch": 0.6479534848028949,
          "rotation": 0,
          "target": "5-bureau-2"
        },
        {
          "yaw": -1.1191923828413637,
          "pitch": 0.5811946409141119,
          "rotation": 0,
          "target": "6-bureau-3"
        },
        {
          "yaw": -1.4608405839192538,
          "pitch": 0.243473430653209,
          "rotation": 0,
          "target": "10-espace-detente"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-bureau-1",
      "name": "Bureau 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.0701541405524218,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.071438513037371,
          "pitch": 0.3732882931906331,
          "rotation": 0,
          "target": "3-espace-central"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-bureau-2",
      "name": "Bureau 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.3544136795228159,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.7871789740669777,
          "pitch": 0.4641106857194104,
          "rotation": 0,
          "target": "3-espace-central"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-bureau-3",
      "name": "Bureau 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.7139161564108996,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.4276764971788936,
          "pitch": 0.4273005510284005,
          "rotation": 0,
          "target": "3-espace-central"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-sanitaires",
      "name": "Sanitaires",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.7086262721276706,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.7086262721276706,
          "pitch": 0.6852573968257337,
          "rotation": 0,
          "target": "3-espace-central"
        },
        {
          "yaw": -0.9780989220598338,
          "pitch": 0.24979918848775817,
          "rotation": 0,
          "target": "13-bureau-5"
        },
        {
          "yaw": -1.3638772453514032,
          "pitch": 0.27439719929345335,
          "rotation": 0,
          "target": "14-local-technique"
        },
        {
          "yaw": -1.2712643377249735,
          "pitch": 0.22,
          "rotation": 0,
          "target": "10-espace-detente"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-open-space",
      "name": "Open space",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 2.9658746574656387,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.9658746574656387,
          "pitch": 0.36096808147228304,
          "rotation": 0,
          "target": "10-espace-detente"
        },
        {
          "yaw": 2.331890819562764,
          "pitch": 0.45859473818672086,
          "rotation": 0,
          "target": "9-open-space-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-open-space-2",
      "name": "Open space (vue 2)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.2617993877991496,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -2.8797932657906435,
          "pitch": 0.75,
          "rotation": 0,
          "target": "8-open-space"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-espace-detente",
      "name": "Espace détente",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.4206401894001508,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.4206401894001508,
          "pitch": 0.2945620873343981,
          "rotation": 0,
          "target": "7-sanitaires"
        },
        {
          "yaw": -0.21550936778640548,
          "pitch": 0.3097297719863939,
          "rotation": 0,
          "target": "8-open-space"
        },
        {
          "yaw": -2.289891589929726,
          "pitch": 0.676081950282974,
          "rotation": 0,
          "target": "11-bureau-4"
        },
        {
          "yaw": -1.125349669168494,
          "pitch": 0.2858182186485002,
          "rotation": 0,
          "target": "12-petit-bureau"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-bureau-4",
      "name": "Bureau 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.8110974358544638,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.330495217735329,
          "pitch": 0.6001685430599597,
          "rotation": 0,
          "target": "10-espace-detente"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-petit-bureau",
      "name": "Petit bureau",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.7418808498419818,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.3997118037478113,
          "pitch": 0.6250234345406303,
          "rotation": 0,
          "target": "10-espace-detente"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-bureau-5",
      "name": "Bureau 5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.2600239859736657,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.8815686676161272,
          "pitch": 0.3853054544067911,
          "rotation": 0,
          "target": "7-sanitaires"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-local-technique",
      "name": "Local technique",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.7050082458777709,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.436584407712022,
          "pitch": 0.75,
          "rotation": 0,
          "target": "7-sanitaires"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Bureaux 234 m² Ovalie",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
