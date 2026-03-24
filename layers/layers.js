var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'รายชื่อโรงเรียนมัธยมในจังหวัดขอนแก่น',
                interactive: true,
    title: 'รายชื่อโรงเรียนมัธยมในจังหวัดขอนแก่น<br />\
    <img src="styles/legend/_1_0.png" /> กระนวน<br />\
    <img src="styles/legend/_1_1.png" /> เขาสวนกวาง<br />\
    <img src="styles/legend/_1_2.png" /> โคกโพธิ์ไชย<br />\
    <img src="styles/legend/_1_3.png" /> ชุมแพ<br />\
    <img src="styles/legend/_1_4.png" /> ซำสูง<br />\
    <img src="styles/legend/_1_5.png" /> โนนศิลา<br />\
    <img src="styles/legend/_1_6.png" /> โนนสะอาด<br />\
    <img src="styles/legend/_1_7.png" /> บ้านเขว้า<br />\
    <img src="styles/legend/_1_8.png" /> บ้านไผ่<br />\
    <img src="styles/legend/_1_9.png" /> บ้านฝาง<br />\
    <img src="styles/legend/_1_10.png" /> บ้านแฮด<br />\
    <img src="styles/legend/_1_11.png" /> เปือยน้อย<br />\
    <img src="styles/legend/_1_12.png" /> พระยืน<br />\
    <img src="styles/legend/_1_13.png" /> พล<br />\
    <img src="styles/legend/_1_14.png" /> ภูเวียง<br />\
    <img src="styles/legend/_1_15.png" /> มัญจาคีรี<br />\
    <img src="styles/legend/_1_16.png" /> เมืองขอนแก่น<br />\
    <img src="styles/legend/_1_17.png" /> เวียงเก่า<br />\
    <img src="styles/legend/_1_18.png" /> แวงน้อย<br />\
    <img src="styles/legend/_1_19.png" /> แวงใหญ่<br />\
    <img src="styles/legend/_1_20.png" /> สีชมพู<br />\
    <img src="styles/legend/_1_21.png" /> หนองนาคำ<br />\
    <img src="styles/legend/_1_22.png" /> หนองเรือ<br />\
    <img src="styles/legend/_1_23.png" /> หนองสองห้อง<br />\
    <img src="styles/legend/_1_24.png" /> อุบลรัตน์<br />\
    <img src="styles/legend/_1_25.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1];
lyr__1.set('fieldAliases', {'name': 'name', 'district': 'district', 'province': 'province', 'type': 'type', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr__1.set('fieldImages', {'name': 'TextEdit', 'district': 'TextEdit', 'province': 'TextEdit', 'type': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', });
lyr__1.set('fieldLabels', {'name': 'no label', 'district': 'no label', 'province': 'no label', 'type': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});