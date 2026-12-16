  mapboxgl.accessToken = mapToken;
  
    const map = new mapboxgl.Map({
        container: 'map', // container ID
        style : 'mapbox://styles/mapbox/streets-v12', // style URL
        center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });

    const marker2 = new mapboxgl.Marker({ color: 'black', rotation: 0 })
    .setLngLat(listing.geometry.coordinates)     // yahan pe vo coordinates aayenge jo hm listing mei geometry field ke coordinates denge..
    .setPopup(new mapboxgl.Popup({offset : 25}).setHTML(`<h5>${listing.title}</h5><p>Exact location will be providing after booking!</p>`)) // add popup
    .addTo(map);


    // for any error handling
    map.on('error', (e) => {
      console.error("MAPBOX ERROR:", e);
      console.error("Error details:", e.error);
  });
  
  map.on('load', () => {
      console.log("MAP LOADED SUCCESSFULLY");
  });