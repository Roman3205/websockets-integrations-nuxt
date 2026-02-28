const room = 'ROOM'

export default defineWebSocketHandler({
    upgrade(request) {
        console.log('protocol updated')
    },

    open(peer) {
        console.log('opened ws')
        peer.subscribe(room)

        peer.publish(room, 'Another user joined the chat')
    },

    close(peer, details) {
        console.log('closed ws')
        peer.publish(room, `[system] ${peer} has left the chat!`);
        peer.unsubscribe(room);
    },

    error(peer, error) {
        console.log('error on ws', error)
    },

    message(peer, message) {        
        if (message.text() === 'ping') {
            peer.send('pong')
            return
        }
        peer.publish(room, message.text())
    },
})