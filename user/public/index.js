am5.ready(function() {

// Create root element
var root = am5.Root.new("chartdiv");

// Set themes
root.setThemes([
  am5themes_Animated.new(root),
  am5themes_Dark.new(root)
]);

// Create the map chart
var chart = root.container.children.push(am5map.MapChart.new(root, {
  panX: "translateX",
  panY: "translateY",
  projection: am5map.geoMercator(),
  homeGeoPoint: { longitude: 77.2090, latitude: 28.6139 }
}));

// Create title and toggle controls
var cont = chart.children.push(am5.Container.new(root, {
  layout: root.horizontalLayout,
  x: 20,
  y: 20,
  paddingBottom: 10
}));

cont.children.push(am5.Label.new(root, {
  centerY: am5.p50,
  text: "Map",
  fill: am5.color(0xffffff)
}));

var switchButton = cont.children.push(am5.Button.new(root, {
  themeTags: ["switch"],
  centerY: am5.p50,
  icon: am5.Circle.new(root, {
    themeTags: ["icon"]
  })
}));

switchButton.on("active", function() {
  if (!switchButton.get("active")) {
    chart.set("projection", am5map.geoMercator());
    chart.set("panX", "translateX");
    chart.set("panY", "translateY");
  } else {
    chart.set("projection", am5map.geoOrthographic());
    chart.set("panX", "rotateX");
    chart.set("panY", "rotateY");
  }
});

cont.children.push(am5.Label.new(root, {
  centerY: am5.p50,
  text: "Globe",
  fill: am5.color(0xffffff)
}));

// Add background series
var backgroundSeries = chart.series.push(am5map.MapPolygonSeries.new(root, {}));
backgroundSeries.mapPolygons.template.setAll({
  fill: am5.color(0x061125),
  fillOpacity: 1,
  strokeOpacity: 0
});
backgroundSeries.data.push({
  geometry: am5map.getGeoRectangle(90, 180, -90, -180)
});

// Add world map polygons
var polygonSeries = chart.series.push(am5map.MapPolygonSeries.new(root, {
  geoJSON: am5geodata_worldLow,
  exclude: ["AQ"]
}));

polygonSeries.mapPolygons.template.setAll({
  fill: am5.color(0x01ACEB),
  fillOpacity: 0.6,
  strokeWidth: 0.5,
  stroke: am5.color(0x01ACEB)
});

polygonSeries.mapPolygons.template.states.create("hover", {
  fill: am5.color(0x3b5998)
});

// Add grid lines
var graticuleSeries = chart.series.push(am5map.GraticuleSeries.new(root, {}));
graticuleSeries.mapLines.template.setAll({
  stroke: am5.color(0x3b5998),
  strokeOpacity: 0.2
});

// Create series for the invisible flight paths
var lineSeries = chart.series.push(am5map.MapLineSeries.new(root, {}));
lineSeries.mapLines.template.setAll({
  stroke: root.interfaceColors.get("alternativeBackground"),
  strokeOpacity: 0
});

// Create series for the visible animated flight paths
var animatedLineSeries = chart.series.push(am5map.MapLineSeries.new(root, {}));
animatedLineSeries.mapLines.template.setAll({
  stroke: am5.color(0xf9a004),
  strokeWidth: 3.5,
  strokeOpacity: 0.8
});

// Create series for the city points
var citySeries = chart.series.push(
  am5map.MapPointSeries.new(root, {})
);

citySeries.bullets.push(function() {
  // Create container for the star effect
  var container = am5.Container.new(root, {
    tooltipText: "{title}",
    tooltipY: 0
  });
  
  // Create glow effect
  var glow = am5.Circle.new(root, {
    radius: 8,
    fill: am5.color(0xf9a004),
    fillOpacity: 0.4
  });
  
  // Create main circle
  var circle = am5.Circle.new(root, {
    radius: 5,
    fill: am5.color(0xffffff),
    stroke: am5.color(0xf9a004),
    strokeWidth: 1.5
  });
  
  // Add elements to container
  container.children.push(glow);
  container.children.push(circle);
  
  // Add a subtle pulsating animation
  glow.animate({
    key: "scale",
    from: 0.9,
    to: 1.2,
    duration: 2000,
    loops: Infinity,
    easing: am5.ease.yoyo(am5.ease.cubic)
  });

  return am5.Bullet.new(root, {
    sprite: container
  });
});

// Create series for the animated bullets
var animatedBulletSeries = chart.series.push(
  am5map.MapPointSeries.new(root, {})
);

animatedBulletSeries.bullets.push(function() {
  // Create container for the star effect
  var container = am5.Container.new(root, {});
  
  // Create main circle with glow effect
  var circle = am5.Circle.new(root, {
    radius: 5,
    fill: am5.color(0xf9a004)
  });
  
  // Create smaller bright center
  var centerGlow = am5.Circle.new(root, {
    radius: 2,
    fill: am5.color(0xFFFFFF)
  });
  
  // Add elements to container
  container.children.push(circle);
  container.children.push(centerGlow);
  
  // Add a pulsating animation
  circle.animate({
    key: "scale",
    from: 0.8,
    to: 1.3,
    duration: 800,
    loops: Infinity,
    easing: am5.ease.yoyo(am5.ease.cubic)
  });
  
  // Add a flickering animation to the center
  centerGlow.animate({
    key: "opacity",
    from: 0.5,
    to: 1,
    duration: 600,
    loops: Infinity,
    easing: am5.ease.yoyo(am5.ease.cubic)
  });

  return am5.Bullet.new(root, {
    sprite: container
  });
});

// Define cities
var cities = [
  {
    id: "newdelhi",
    title: "New Delhi",
    geometry: { type: "Point", coordinates: [77.2090, 28.6139] }
  },
  {
    id: "dubai",
    title: "Dubai",
    geometry: { type: "Point", coordinates: [55.2708, 25.2048] }
  },
  {
    id: "sydney",
    title: "Sydney",
    geometry: { type: "Point", coordinates: [151.2093, -33.8688] }
  },
  {
    id: "newyork",
    title: "New York",
    geometry: { type: "Point", coordinates: [-74.0060, 40.7128] }
  },
  {
    id: "london",
    title: "London",
    geometry: { type: "Point", coordinates: [-0.1276, 51.5074] }
  },
  {
    id: "tokyo",
    title: "Tokyo",
    geometry: { type: "Point", coordinates: [139.6917, 35.6895] }
  },
  {
    id: "paris",
    title: "Paris",
    geometry: { type: "Point", coordinates: [2.3522, 48.8566] }
  },
  {
    id: "singapore",
    title: "Singapore",
    geometry: { type: "Point", coordinates: [103.8198, 1.3521] }
  }
];

citySeries.data.setAll(cities);

// Define origin and destinations
var destinations = ["dubai", "sydney", "newyork", "london", "tokyo", "paris", "singapore"];
var originDataItem = citySeries.getDataItemById("newdelhi");

// Create a function to stagger the animation starts
function startAnimationsWithDelay() {
  var delay = 0;
  
  am5.array.each(destinations, function(did) {
    var destinationDataItem = citySeries.getDataItemById(did);
    var lineDataItem = lineSeries.pushDataItem({});
    lineDataItem.set("pointsToConnect", [originDataItem, destinationDataItem]);

    var startDataItem = animatedBulletSeries.pushDataItem({
      lineDataItem: lineDataItem,
      positionOnLine: 0
    });

    var endDataItem = animatedBulletSeries.pushDataItem({
      lineDataItem: lineDataItem,
      positionOnLine: 1
    });

    var animatedLineDataItem = animatedLineSeries.pushDataItem({});
    animatedLineDataItem.set("pointsToConnect", [startDataItem, endDataItem]);

    var lon0 = originDataItem.get("longitude");
    var lat0 = originDataItem.get("latitude");

    var lon1 = destinationDataItem.get("longitude");
    var lat1 = destinationDataItem.get("latitude");

    var distance = Math.hypot(lon1 - lon0, lat1 - lat0);
    var duration = distance * 100;

    // Start animation with a delay
    setTimeout(function() {
      animateStart(startDataItem, endDataItem, duration);
    }, delay);
    
    delay += 1000; // Add 1 second delay between each flight start
  });
}

function animateStart(startDataItem, endDataItem, duration) {
  var startAnimation = startDataItem.animate({
    key: "positionOnLine",
    from: 0,
    to: 1,
    duration: duration
  });

  startAnimation.events.on("stopped", function() {
    animateEnd(startDataItem, endDataItem, duration);
  });
}

function animateEnd(startDataItem, endDataItem, duration) {
  startDataItem.set("positionOnLine", 0);
  var endAnimation = endDataItem.animate({
    key: "positionOnLine",
    from: 0,
    to: 1,
    duration: duration
  });

  endAnimation.events.on("stopped", function() {
    animateStart(startDataItem, endDataItem, duration);
  });
}

// Set initial zoom
polygonSeries.events.on("datavalidated", function() {
  chart.zoomToGeoPoint({
    longitude: 77.2090,
    latitude: 28.6139
  }, 2);
  
  // Start animations after a short delay
  setTimeout(startAnimationsWithDelay, 1000);
});

// Add a nice fade-in effect
chart.appear(1000, 100);

}); // end am5.ready()