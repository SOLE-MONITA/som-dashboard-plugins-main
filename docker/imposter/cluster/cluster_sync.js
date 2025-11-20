
var storeSom = stores.open('storeSom');
var attemptRestart = storeSom.load('attempt');


if(attemptRestart < 5){
    storeSom.save('attempt', attemptRestart + 1);
    respond()
        .withStatusCode(200)
        .withFile('cluster/cluster_sync_no_sync.json')
} else {
    storeSom.save('attempt', 0);
    respond()
        .withStatusCode(200)
        .withFile('cluster/cluster_sync.json')
}
