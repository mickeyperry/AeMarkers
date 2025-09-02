// Add Markers at Selected Layers' In-Points
// This script adds composition markers at each selected layer's in-point with the layer name

(function addMarkersAtInPoints() {
    // Check if After Effects is available
    if (typeof app === "undefined") {
        alert("This script must be run in After Effects");
        return;
    }
    
    // Get the active composition
    var comp = app.project.activeItem;
    
    // Check if there's an active composition
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please select a composition first");
        return;
    }
    
    // Get selected layers
    var selectedLayers = comp.selectedLayers;
    
    // Check if any layers are selected
    if (selectedLayers.length === 0) {
        alert("Please select at least one layer");
        return;
    }
    
    // Begin undo group
    app.beginUndoGroup("Add Markers at Layer In-Points");
    
    try {
        // Loop through selected layers
        for (var i = 0; i < selectedLayers.length; i++) {
            var layer = selectedLayers[i];
            var layerName = layer.name;
            var inPoint = layer.inPoint;
            
            // Get the layer's marker property (not composition's)
            var markers = layer.property("Marker");
            
            // Check if there's already a marker at this time position
            var existingMarkerIndex = -1;
            var tolerance = 0.001; // Small tolerance for time comparison
            
            for (var j = 1; j <= markers.numKeys; j++) {
                var markerTime = markers.keyTime(j);
                if (Math.abs(markerTime - inPoint) < tolerance) {
                    existingMarkerIndex = j;
                    break;
                }
            }
            
            // Create a new marker with the layer name as comment
            var newMarker = new MarkerValue(layerName);
            newMarker.comment = layerName;
            newMarker.duration = 0; // Point marker (no duration)
            
            // Either overwrite existing marker or add new one
            if (existingMarkerIndex > 0) {
                // Overwrite existing marker
                markers.setValueAtKey(existingMarkerIndex, newMarker);
            } else {
                // Add new marker at the exact in-point time
                var markerIndex = markers.addKey(inPoint);
                markers.setValueAtKey(markerIndex, newMarker);
            }
        }
        
        // Show success message
        alert("Successfully added " + selectedLayers.length + " marker(s) at layer in-points");
        
    } catch (error) {
        alert("Error occurred: " + error.toString());
    } finally {
        // End undo group
        app.endUndoGroup();
    }
})();