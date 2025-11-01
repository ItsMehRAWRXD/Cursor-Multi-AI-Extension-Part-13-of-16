/**
 * FileAgentBrowser - Browser-based agent introspection system
 * Indexes desktop files and turns them into runtime-capable agents with fusion capabilities
 */

class FileAgentBrowser {
    constructor() {
        this.fileAgents = new Map();
        this.glyphCanvas = null;
        this.entropyThreshold = 0.8;
        this.quarantinedAgents = new Set();
        this.fusionTrails = [];

        // Initialize components
        this.initializeUI();
        this.startFileMonitoring();

        console.log('🔍 FileAgentBrowser initialized');
    }

    /**
     * Initialize the browser UI components
     */
    initializeUI() {
        this.createHUDPanel();
        this.initializeGlyphCanvas();
        this.createFusionControls();
    }

    /**
     * Create the main HUD panel for swarm status
     */
    createHUDPanel() {
        // Remove existing HUD if present
        const existingHUD = document.getElementById('file-agent-hud');
        if (existingHUD) {
            existingHUD.remove();
        }

        const hud = document.createElement('div');
        hud.id = 'file-agent-hud';
        hud.innerHTML = `
            <div class="hud-header">
                <h3>🧠 Desktop Swarm Status</h3>
                <div class="swarm-stats">
                    <span class="stat">Agents: <span id="agent-count">0</span></span>
                    <span class="stat">Entropy: <span id="avg-entropy">0.0</span></span>
                    <span class="stat">Quarantined: <span id="quarantined-count">0</span></span>
                </div>
            </div>
            <div class="agent-grid" id="agent-grid">
                <!-- Agents will be populated here -->
            </div>
            <div class="fusion-log" id="fusion-log">
                <h4>Fusion Events</h4>
                <!-- Fusion events will be logged here -->
            </div>
        `;

        // Style the HUD
        this.styleHUD(hud);

        document.body.appendChild(hud);
        console.log('📊 HUD Panel created');
    }

    /**
     * Initialize the GlyphCanvas for visual effects
     */
    initializeGlyphCanvas() {
        if (typeof GlyphCanvas !== 'undefined') {
            this.glyphCanvas = new GlyphCanvas('glyph-canvas');
            console.log('🎨 GlyphCanvas initialized');
        } else {
            console.warn('⚠️ GlyphCanvas not available, visual effects disabled');
        }
    }

    /**
     * Create fusion control buttons
     */
    createFusionControls() {
        const controls = document.createElement('div');
        controls.id = 'fusion-controls';
        controls.innerHTML = `
            <button id="trigger-fusion" class="fusion-btn">🚀 Trigger Fusion</button>
            <button id="quarantine-check" class="fusion-btn">🔍 Verify Signatures</button>
            <button id="clear-quarantine" class="fusion-btn">🧹 Clear Quarantine</button>
        `;

        this.styleFusionControls(controls);

        // Add event listeners
        controls.querySelector('#trigger-fusion').addEventListener('click', () => {
            this.triggerManualFusion();
        });

        controls.querySelector('#quarantine-check').addEventListener('click', () => {
            this.verifyAllSignatures();
        });

        controls.querySelector('#clear-quarantine').addEventListener('click', () => {
            this.clearQuarantine();
        });

        document.body.appendChild(controls);
    }

    /**
     * Start monitoring files for changes
     */
    startFileMonitoring() {
        // Initial scan of desktop files
        this.scanDesktopFiles();

        // Set up periodic monitoring
        setInterval(() => {
            this.scanDesktopFiles();
            this.updateEntropyMonitoring();
        }, 5000); // Every 5 seconds
    }

    /**
     * Scan desktop directory for files to agentify
     */
    async scanDesktopFiles() {
        try {
            // This would typically use a backend API to scan files
            // For now, we'll simulate with known files from the user's description
            const desktopFiles = [
                { name: 'nasm.exe', path: 'C:/Users/HiH8e/OneDrive/Desktop/nasm.exe', type: 'executable', size: 1234567 },
                { name: 'foundry.modelinfo.json', path: 'C:/Users/HiH8e/OneDrive/Desktop/foundry.modelinfo.json', type: 'metadata', size: 2345 },
                { name: 'ShadowExplorerPortable-0.9', path: 'C:/Users/HiH8e/OneDrive/Desktop/ShadowExplorerPortable-0.9/', type: 'directory', size: 0 },
                { name: 'RawrZ-Working-Encryption.html', path: 'C:/Users/HiH8e/OneDrive/Desktop/RawrZ-Working-Encryption.html', type: 'interface', size: 5678 },
                { name: 'All of It.txt', path: 'C:/Users/HiH8e/OneDrive/Desktop/All of It.txt', type: 'memory', size: 12345 },
                { name: 'copilot.txt', path: 'C:/Users/HiH8e/OneDrive/Desktop/copilot.txt', type: 'memory', size: 23456 },
                { name: 'Deepseek R1 2.5.txt', path: 'C:/Users/HiH8e/OneDrive/Desktop/Deepseek R1 2.5.txt', type: 'memory', size: 34567 }
            ];

            for (const file of desktopFiles) {
                await this.agentifyFile(file);
            }

            this.updateHUDDisplay();
        } catch (error) {
            console.error('❌ Error scanning desktop files:', error);
        }
    }

    /**
     * Convert a file into a runtime-capable agent
     */
    async agentifyFile(file) {
        const fileId = this.generateFileId(file);

        if (this.fileAgents.has(fileId)) {
            return; // Already agentified
        }

        // Calculate initial entropy
        const entropy = this.calculateFileEntropy(file);

        // Create file agent
        const agent = {
            id: fileId,
            name: file.name,
            path: file.path,
            type: file.type,
            size: file.size,
            entropy: entropy,
            status: 'active',
            capabilities: this.determineCapabilities(file),
            signature: await this.generateSignature(file),
            created: Date.now(),
            lastSeen: Date.now()
        };

        this.fileAgents.set(fileId, agent);

        // Add to glyph visualization
        if (this.glyphCanvas) {
            this.glyphCanvas.addGlyph(
                `${agent.name} (${agent.type})`,
                'agent',
                entropy,
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );
        }

        console.log(`🤖 Agentified: ${file.name} (entropy: ${entropy.toFixed(2)})`);
    }

    /**
     * Generate unique ID for file
     */
    generateFileId(file) {
        return `${file.name}_${file.size}_${file.type}`.replace(/[^a-zA-Z0-9]/g, '_');
    }

    /**
     * Calculate entropy for a file
     */
    calculateFileEntropy(file) {
        // Base entropy calculation
        let entropy = 0.5;

        // Adjust based on file type
        switch (file.type) {
            case 'executable':
                entropy += 0.3; // Executables tend to be more complex
                break;
            case 'memory':
                entropy += 0.2; // Memory files might have varied content
                break;
            case 'interface':
                entropy += 0.1; // Interface files are moderately complex
                break;
            case 'metadata':
                entropy += 0.4; // Metadata files can be highly structured
                break;
        }

        // Adjust based on size (larger files might be more complex)
        if (file.size > 10000) entropy += 0.1;
        if (file.size > 100000) entropy += 0.1;

        return Math.min(entropy, 1.0);
    }

    /**
     * Determine agent capabilities based on file type
     */
    determineCapabilities(file) {
        const capabilities = [];

        switch (file.type) {
            case 'executable':
                capabilities.push('compile', 'execute', 'disassemble');
                break;
            case 'metadata':
                capabilities.push('context_injection', 'model_info');
                break;
            case 'interface':
                capabilities.push('ui_logic', 'interaction');
                break;
            case 'memory':
                capabilities.push('memory_core', 'context_sync');
                break;
        }

        return capabilities;
    }

    /**
     * Generate cryptographic signature for file
     */
    async generateSignature(file) {
        // In a real implementation, this would use crypto.subtle
        // For now, we'll create a simple hash
        const signature = btoa(`${file.name}_${file.size}_${file.type}`).substring(0, 16);
        return signature;
    }

    /**
     * Update entropy monitoring and trigger fusion if needed
     */
    updateEntropyMonitoring() {
        const agents = Array.from(this.fileAgents.values());
        const avgEntropy = agents.reduce((sum, agent) => sum + agent.entropy, 0) / agents.length;

        // Update agent entropy over time
        agents.forEach(agent => {
            // Simulate entropy changes
            agent.entropy += (Math.random() - 0.5) * 0.1;
            agent.entropy = Math.max(0, Math.min(1, agent.entropy));
        });

        // Check for fusion triggers
        if (avgEntropy > this.entropyThreshold) {
            this.triggerFusion();
        }

        // Update visual representation
        if (this.glyphCanvas) {
            agents.forEach(agent => {
                // Update glyph colors based on entropy
                const color = this.getEntropyColor(agent.entropy, agent.type);
                // Glyph updates would go here
            });
        }

        this.updateHUDDisplay();
    }

    /**
     * Trigger fusion of high-entropy agents
     */
    triggerFusion() {
        const highEntropyAgents = Array.from(this.fileAgents.values())
            .filter(agent => agent.entropy > this.entropyThreshold && !this.quarantinedAgents.has(agent.id));

        if (highEntropyAgents.length < 2) {
            return; // Need at least 2 agents to fuse
        }

        // Create fusion group
        const fusionGroup = highEntropyAgents.slice(0, 3); // Fuse up to 3 agents
        const megaAgent = this.createMegaAgent(fusionGroup);

        // Log fusion event
        this.logFusionEvent(fusionGroup, megaAgent);

        // Update visual effects
        this.createFusionTrails(fusionGroup);

        console.log(`🔥 Fusion triggered: ${fusionGroup.length} agents combined into ${megaAgent.name}`);
    }

    /**
     * Create a MegaAgent from fused agents
     */
    createMegaAgent(agents) {
        const megaAgent = {
            id: `mega_${Date.now()}`,
            name: `MegaAgent_${agents.length}`,
            type: 'fusion',
            entropy: Math.max(...agents.map(a => a.entropy)),
            status: 'fused',
            capabilities: [...new Set(agents.flatMap(a => a.capabilities))],
            signature: 'FUSED_' + agents.map(a => a.signature).join('_'),
            created: Date.now(),
            sourceAgents: agents.map(a => a.id)
        };

        // Mark source agents as fused
        agents.forEach(agent => {
            agent.status = 'fused';
            agent.fusedInto = megaAgent.id;
        });

        this.fileAgents.set(megaAgent.id, megaAgent);
        return megaAgent;
    }

    /**
     * Create visual fusion trails between agents
     */
    createFusionTrails(agents) {
        if (!this.glyphCanvas) return;

        // Create trails between agent positions
        for (let i = 0; i < agents.length - 1; i++) {
            const startX = Math.random() * window.innerWidth;
            const startY = Math.random() * window.innerHeight;
            const endX = Math.random() * window.innerWidth;
            const endY = Math.random() * window.innerHeight;

            this.glyphCanvas.addSyncTrail(startX, startY, endX, endY, 0.8);

            // Add fusion particles
            this.glyphCanvas.createParticles(
                (startX + endX) / 2,
                (startY + endY) / 2,
                20
            );
        }
    }

    /**
     * Verify signatures of all agents
     */
    async verifyAllSignatures() {
        const agents = Array.from(this.fileAgents.values());
        let quarantinedCount = 0;

        for (const agent of agents) {
            const currentSignature = await this.generateSignature({
                name: agent.name,
                size: agent.size,
                type: agent.type
            });

            if (currentSignature !== agent.signature) {
                this.quarantineAgent(agent.id);
                quarantinedCount++;
            }
        }

        this.logEvent(`🔍 Signature verification complete. ${quarantinedCount} agents quarantined.`);
        this.updateHUDDisplay();
    }

    /**
     * Quarantine an agent
     */
    quarantineAgent(agentId) {
        const agent = this.fileAgents.get(agentId);
        if (!agent) return;

        agent.status = 'quarantined';
        this.quarantinedAgents.add(agentId);

        // Visual feedback
        if (this.glyphCanvas) {
            this.glyphCanvas.addGlyph(
                `QUARANTINE: ${agent.name}`,
                'agent',
                1.0, // Maximum entropy for quarantined
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );
        }

        console.log(`🚫 Agent quarantined: ${agent.name}`);
    }

    /**
     * Clear quarantine for all agents
     */
    clearQuarantine() {
        this.quarantinedAgents.clear();

        // Reset quarantined agents
        this.fileAgents.forEach(agent => {
            if (agent.status === 'quarantined') {
                agent.status = 'active';
            }
        });

        this.logEvent('🧹 Quarantine cleared for all agents');
        this.updateHUDDisplay();
    }

    /**
     * Update the HUD display with current agent status
     */
    updateHUDDisplay() {
        const agentCount = this.fileAgents.size;
        const agents = Array.from(this.fileAgents.values());
        const avgEntropy = agents.length > 0 ?
            agents.reduce((sum, agent) => sum + agent.entropy, 0) / agents.length : 0;
        const quarantinedCount = this.quarantinedAgents.size;

        // Update stats
        const countEl = document.getElementById('agent-count');
        const entropyEl = document.getElementById('avg-entropy');
        const quarantinedEl = document.getElementById('quarantined-count');

        if (countEl) countEl.textContent = agentCount;
        if (entropyEl) entropyEl.textContent = avgEntropy.toFixed(2);
        if (quarantinedEl) quarantinedEl.textContent = quarantinedCount;

        // Update agent grid
        this.updateAgentGrid(agents);

        // Update HUD styling based on entropy
        const hud = document.getElementById('file-agent-hud');
        if (hud) {
            hud.className = avgEntropy > 0.8 ? 'high-entropy' :
                           avgEntropy > 0.6 ? 'medium-entropy' : 'low-entropy';
        }
    }

    /**
     * Update the agent grid in the HUD
     */
    updateAgentGrid(agents) {
        const grid = document.getElementById('agent-grid');
        if (!grid) return;

        grid.innerHTML = '';

        agents.slice(0, 20).forEach(agent => { // Show max 20 agents
            const agentCard = document.createElement('div');
            agentCard.className = `agent-card ${agent.status}`;
            agentCard.innerHTML = `
                <div class="agent-name">${agent.name}</div>
                <div class="agent-type">${agent.type}</div>
                <div class="agent-entropy">Entropy: ${agent.entropy.toFixed(2)}</div>
                <div class="agent-status">${agent.status}</div>
            `;

            // Color coding based on entropy
            const color = this.getEntropyColor(agent.entropy, agent.type);
            agentCard.style.borderLeft = `4px solid ${color}`;

            grid.appendChild(agentCard);
        });
    }

    /**
     * Get color based on entropy and type
     */
    getEntropyColor(entropy, type) {
        if (entropy > 0.8) return '#ff4444'; // High entropy - red
        if (entropy > 0.6) return '#ffaa00'; // Medium entropy - orange
        return '#00ffff'; // Low entropy - cyan
    }

    /**
     * Log fusion events
     */
    logFusionEvent(sourceAgents, megaAgent) {
        this.logEvent(`🔥 FUSION: ${sourceAgents.map(a => a.name).join(' + ')} → ${megaAgent.name}`);

        if (this.glyphCanvas) {
            this.glyphCanvas.addGlyph(
                `FUSION: ${megaAgent.name}`,
                'agent',
                0.9,
                window.innerWidth / 2,
                window.innerHeight / 2
            );
        }
    }

    /**
     * Log general events
     */
    logEvent(message) {
        const log = document.getElementById('fusion-log');
        if (!log) return;

        const event = document.createElement('div');
        event.className = 'log-event';
        event.innerHTML = `
            <span class="timestamp">${new Date().toLocaleTimeString()}</span>
            <span class="message">${message}</span>
        `;

        log.appendChild(event);

        // Keep only recent events
        while (log.children.length > 50) {
            log.removeChild(log.firstChild);
        }
    }

    /**
     * Manual fusion trigger for testing
     */
    triggerManualFusion() {
        this.logEvent('🚀 Manual fusion triggered');
        this.triggerFusion();
    }

    /**
     * Style the HUD panel
     */
    styleHUD(hud) {
        hud.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            width: 350px;
            background: rgba(10, 10, 15, 0.95);
            border: 1px solid #00ffff;
            border-radius: 8px;
            color: #ffffff;
            font-family: monospace;
            font-size: 12px;
            z-index: 1000;
            backdrop-filter: blur(10px);
        `;

        const headerStyle = `
            padding: 12px;
            border-bottom: 1px solid #00ffff;
            background: rgba(0, 255, 255, 0.1);
        `;

        const statsStyle = `
            display: flex;
            justify-content: space-between;
            margin-top: 8px;
        `;

        const gridStyle = `
            max-height: 300px;
            overflow-y: auto;
            padding: 12px;
        `;

        const logStyle = `
            max-height: 200px;
            overflow-y: auto;
            padding: 12px;
            border-top: 1px solid #00ffff;
            background: rgba(0, 0, 0, 0.3);
        `;

        hud.innerHTML = `
            <style>
                .hud-header { ${headerStyle} }
                .swarm-stats { ${statsStyle} }
                .stat { color: #00ffff; }
                .agent-grid { ${gridStyle} }
                .agent-card {
                    margin: 4px 0;
                    padding: 8px;
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 4px;
                }
                .agent-name { font-weight: bold; }
                .agent-type { color: #888; font-size: 10px; }
                .agent-entropy { color: #ffaa00; font-size: 10px; }
                .agent-status { color: #00ff00; font-size: 10px; }
                .fusion-log { ${logStyle} }
                .log-event {
                    margin: 4px 0;
                    padding: 4px;
                    background: rgba(0, 255, 255, 0.1);
                    border-radius: 3px;
                }
                .timestamp { color: #888; font-size: 10px; }
                .message { margin-left: 8px; }
                .high-entropy { border-color: #ff4444; }
                .medium-entropy { border-color: #ffaa00; }
                .low-entropy { border-color: #00ffff; }
                .quarantined { background: rgba(255, 68, 68, 0.2); }
            </style>
            ${hud.innerHTML}
        `;
    }

    /**
     * Style the fusion controls
     */
    styleFusionControls(controls) {
        controls.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            display: flex;
            gap: 8px;
            z-index: 1000;
        `;

        controls.innerHTML = `
            <style>
                .fusion-btn {
                    padding: 8px 12px;
                    background: rgba(0, 255, 255, 0.2);
                    border: 1px solid #00ffff;
                    border-radius: 4px;
                    color: #ffffff;
                    cursor: pointer;
                    font-family: monospace;
                    font-size: 11px;
                }
                .fusion-btn:hover {
                    background: rgba(0, 255, 255, 0.3);
                }
            </style>
            ${controls.innerHTML}
        `;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FileAgentBrowser;
}

// Global access for browser
if (typeof window !== 'undefined') {
    window.FileAgentBrowser = FileAgentBrowser;
}
