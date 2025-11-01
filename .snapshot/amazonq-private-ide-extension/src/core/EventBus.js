const { EventEmitter } = require('events');

class EventBus extends EventEmitter {
    constructor() {
        super();
        this.setMaxListeners(50);
    }

    static getInstance() {
        if (!EventBus.instance) {
            EventBus.instance = new EventBus();
        }
        return EventBus.instance;
    }
}

module.exports = EventBus;
