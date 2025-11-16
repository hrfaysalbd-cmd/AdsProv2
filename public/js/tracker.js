/**
 * AdsCampaignPro v2.0.0
 * Frontend Placement, Controls, and Persistence Logic
 * (Milestones 3, 4, 5)
 */
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /**
     * Main class to manage a single ad campaign instance.
     */
    class AdCampaign {
        constructor(element) {
            this.el = element;
            this.data = this.el.dataset;
            this.id = this.data.id;
            this.storage = this.data.persistence === 'sessionStorage' ? window.sessionStorage : window.localStorage;
            this.keys = {
                closed: `adcp_closed_${this.id}`,
                minimized: `adcp_minimized_${this.id}`,
            };

            this.init();
        }

        init() {
            // M4: Check persistence first
            if (this.checkPersistence()) {
                // Ad is closed, do nothing else
                return;
            }

            // M3: Handle placement
            this.placeAd();
            
            // M4: Inject controls
            this.injectControls();
            
            // M4: Add info panel content
            this.injectInfoPanel();
            
            // M4: Add event listeners
            this.addListeners();
            
            // M4: Apply minimized state if persistent
            if (this.storage.getItem(this.keys.minimized) === 'true') {
                this.el.classList.add('adcp-minimized');
            }
            
            // Show the ad
            this.el.style.opacity = '1';
        }

        /**
         * M3: Handles all placement logic.
         */
        placeAd() {
            const placement = this.data.placement;
            const zIndex = this.data.zindex || '99999';
            this.el.style.zIndex = zIndex;

            if (placement === 'inline') {
                // Already in place, do nothing
                return;
            }
            
            // For all non-inline ads, move them to the <body>
            document.body.appendChild(this.el);

            if (placement === 'fixed-top') {
                this.el.classList.add('adcp-fixed-top');
                // Add body padding to prevent overlap
                this.addBodyPadding('top');
            } else if (placement === 'fixed-bottom') {
                this.el.classList.add('adcp-fixed-bottom');
            } else if (placement === 'before-selector' || placement === 'after-selector') {
                const selector = this.data.selector;
                if (!selector) {
                    this.fallbackToFixedTop(); // Fallback if no selector
                    return;
                }
                
                try {
                    const target = document.querySelector(selector);
                    if (target) {
                        this.el.classList.add('adcp-selector-placed');
                        if (placement === 'before-selector') {
                            target.parentNode.insertBefore(this.el, target);
                        } else {
                            target.parentNode.insertBefore(this.el, target.nextSibling);
                        }
                    } else {
                        this.fallbackToFixedTop(); // Fallback if selector not found
                    }
                } catch (e) {
                    console.error(`AdsCampaignPro: Invalid selector "${selector}"`, e);
                    this.fallbackToFixedTop(); // Fallback on error
                }
            }
        }
        
        /**
         * M3: Fallback logic for selector placement.
         */
        fallbackToFixedTop() {
            console.warn(`AdsCampaignPro (ID: ${this.id}): Selector not found. Falling back to fixed-top.`);
            this.el.classList.add('adcp-fixed-top');
            this.addBodyPadding('top');
        }

        /**
         * M3: Adds padding to body to avoid overlap with fixed ads.
         */
        addBodyPadding(side) {
            // Use ResizeObserver to keep padding correct
            const ro = new ResizeObserver(entries => {
                for (let entry of entries) {
                    const height = entry.contentRect.height;
                    document.body.style[`padding-${side}`] = `${height}px`;
                }
            });
            ro.observe(this.el);
        }

        /**
         * M4: Injects the HTML for the ad controls.
         */
        injectControls() {
            const controlsWrapper = this.el.querySelector('.adcp-controls-wrapper');
            if (!controlsWrapper) return;

            let html = '';
            if (this.data.info === '1') {
                html += '<button class="adcp-control-btn adcp-control-info" aria-label="Ad Info"></button>';
            }
            if (this.data.minimize === '1') {
                html += '<button class="adcp-control-btn adcp-control-minimize" aria-label="Minimize Ad"></button>';
            }
            if (this.data.close === '1') {
                html += '<button class="adcp-control-btn adcp-control-close" aria-label="Close Ad"></button>';
            }
            controlsWrapper.innerHTML = html;
        }

        /**
         * M4: Adds content to the info panel.
         */
        injectInfoPanel() {
            if (this.data.info === '1' && this.data.infoText) {
                const infoPanel = this.el.querySelector('.adcp-info-panel');
                if (infoPanel) {
                    infoPanel.textContent = this.data.infoText;
                }
            }
        }

        /**
         * M4: Binds click events to the controls.
         */
        addListeners() {
            this.el.addEventListener('click', (e) => {
                if (e.target.classList.contains('adcp-control-close')) {
                    this.handleClose(e);
                }
                if (e.target.classList.contains('adcp-control-minimize')) {
                    this.handleMinimize(e);
                }
                if (e.target.classList.contains('adcp-control-info')) {
                    this.handleInfo(e);
                }
            });
        }

        /**
         * M4: Handles the 'Close' button click.
         */
        handleClose(e) {
            e.preventDefault();
            this.el.classList.add('adcp-closed');
            this.saveState(this.keys.closed, 'true');
            
            // M3: If it was a top-padded ad, remove the padding
            if (this.el.classList.contains('adcp-fixed-top')) {
                document.body.style.paddingTop = '0';
            }

            // M5: Optional AJAX call to record dismissal
            this.sendDismissalAJAX();
        }

        /**
         * M4: Handles the 'Minimize' button click.
         */
        handleMinimize(e) {
            e.preventDefault();
            const isMinimized = this.el.classList.toggle('adcp-minimized');
            this.saveState(this.keys.minimized, isMinimized);
        }

        /**
         * M4: Handles the 'Info' button click.
         */
        handleInfo(e) {
            e.preventDefault();
            this.el.classList.toggle('adcp-info-visible');
        }

        /**
         * M4: Checks persistence on load.
         * @returns {boolean} True if the ad should be closed, false otherwise.
         */
        checkPersistence() {
            if (this.storage.getItem(this.keys.closed) === 'true') {
                this.el.classList.add('adcp-closed');
                return true;
            }
            return false;
        }

        /**
         * M4: Saves a key/value pair to the designated storage.
         */
        saveState(key, value) {
            try {
                this.storage.setItem(key, value);
            } catch (e) {
                console.error('AdsCampaignPro: Could not save state.', e);
            }
        }
        
        /**
         * M5: Sends an optional AJAX call to the server to record the dismissal.
         */
        sendDismissalAJAX() {
            if (typeof adcpPublic === 'undefined' || !adcpPublic.ajax_url) {
                return;
            }

            const formData = new URLSearchParams();
            formData.append('action', 'adcp_dismiss_ad');
            formData.append('nonce', adcpPublic.dismiss_nonce);
            formData.append('post_id', this.id);

            navigator.sendBeacon(adcpPublic.ajax_url, formData);
        }
    }

    // Initialize all ads on the page
    const allAds = document.querySelectorAll('.adcp-campaign-wrapper');
    allAds.forEach(adEl => {
        new AdCampaign(adEl);
    });

});