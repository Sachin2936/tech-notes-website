// Accordion Functionality
class AccordionManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupMainAccordions();
        this.setupNestedAccordions();
    }

    // Main accordion functionality
    setupMainAccordions() {
        const accordionBtns = document.querySelectorAll('.accordion-btn');
        
        accordionBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const accordionDiv = btn.nextElementSibling;
                const isOpen = accordionDiv.style.maxHeight && accordionDiv.style.maxHeight !== '0px';

                // Close all main accordions
                document.querySelectorAll('.accordion-content').forEach(content => {
                    content.style.maxHeight = '0px';
                });

                // Open clicked accordion if it wasn't open
                if (!isOpen) {
                    accordionDiv.style.maxHeight = accordionDiv.scrollHeight + 'px';
                    // Recalculate on nested content changes
                    this.handleAccordionResize(accordionDiv);
                }
            });
        });
    }

    // Nested accordion functionality
    setupNestedAccordions() {
        const nestedBtns = document.querySelectorAll('.nested-btn');
        
        nestedBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const nestedContent = btn.nextElementSibling;
                const isOpen = nestedContent.style.maxHeight && nestedContent.style.maxHeight !== '0px';

                // Close all nested accordions in the same parent
                const parentAccordion = btn.closest('.nested-accordion');
                if (parentAccordion) {
                    parentAccordion.querySelectorAll('.nested-content').forEach(content => {
                        content.style.maxHeight = '0px';
                    });
                }

                // Open clicked nested accordion if it wasn't open
                if (!isOpen) {
                    nestedContent.style.maxHeight = nestedContent.scrollHeight + 'px';
                    // Update parent accordion height
                    this.updateParentAccordionHeight(nestedContent);
                }
            });
        });
    }

    // Update parent accordion height when nested content expands
    updateParentAccordionHeight(element) {
        const parentContent = element.closest('.accordion-content');
        if (parentContent) {
            setTimeout(() => {
                parentContent.style.maxHeight = parentContent.scrollHeight + 'px';
            }, 50);
        }
    }

    // Handle accordion resize on nested changes
    handleAccordionResize(accordionDiv) {
        // Watch for nested content changes
        const observer = new MutationObserver(() => {
            accordionDiv.style.maxHeight = accordionDiv.scrollHeight + 'px';
        });

        observer.observe(accordionDiv, {
            attributes: false,
            childList: true,
            subtree: true,
            characterData: true
        });
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    new AccordionManager();
});
