import { ref } from 'vue'

export const createPieChart = (dataset) => {
    const config = ref({
        debug: false,
        type: 'classic',
        loading: false,
        pie: false,
        autoSize: true,
        responsive: false,
        theme: '',
        customPalette: [],
        useCssAnimation: true,
        events: {
            datapointEnter: null,
            datapointLeave: null,
            datapointClick: null
        },
        serieToggleAnimation: {
            show: true,
            durationMs: 500
        },
        startAnimation: {
            show: true,
            durationMs: 1000,
            staggerMs: 50
        },
        useBlurOnHover: true,
        userOptions: {
            show: false,
            showOnChartHover: false,
            keepStateOnChartLeave: true,
            position: 'right',
            buttons: {
                tooltip: true,
                pdf: true,
                csv: true,
                img: true,
                table: true,
                labels: true,
                fullscreen: true,
                sort: false,
                stack: false,
                animation: false,
                annotator: true
            },
            callbacks: {
                animation: null,
                annotator: null,
                csv: null,
                fullscreen: null,
                img: null,
                labels: null,
                pdf: null,
                sort: null,
                stack: null,
                table: null,
                tooltip: null
            },
            buttonTitles: {
                open: 'Open options',
                close: 'Close options',
                tooltip: 'Toggle tooltip',
                pdf: 'Download PDF',
                csv: 'Download CSV',
                img: 'Download PNG',
                table: 'Toggle table',
                labels: 'Toggle labels',
                fullscreen: 'Toggle fullscreen',
                annotator: 'Toggle annotator'
            },
            print: {
                scale: 2,
                orientation: 'auto',
                overflowTolerance: 0.2
            }
        },
        translations: {
            total: 'Total',
            average: 'Average'
        },
        table: {
            show: false,
            responsiveBreakpoint: 400,
            useDialog: false,
            th: {
                backgroundColor: '#FFFFFFff',
                color: '#1A1A1Aff',
                outline: 'none'
            },
            td: {
                backgroundColor: '#FFFFFFff',
                color: '#1A1A1Aff',
                outline: 'none',
                roundingValue: 0,
                roundingPercentage: 0
            },
            columnNames: {
                series: 'Series',
                value: 'Value',
                percentage: 'Percentage'
            }
        },
        style: {
            fontFamily: 'inherit',
            chart: {
                useGradient: true,
                gradientIntensity: 40,
                backgroundColor: '#242424ff',
                color: '#e0e0e0ff',
                padding: {
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0
                },
                width: 512,
                height: 360,
                layout: {
                    curvedMarkers: false,
                    labels: {
                        dataLabels: {
                            show: true,
                            useLabelSlots: false,
                            hideUnderValue: 3,
                            prefix: '',
                            suffix: ''
                        },
                        value: {
                            rounding: 0,
                            show: true,
                            formatter: null
                        },
                        percentage: {
                            color: '#e0e0e0ff',
                            bold: true,
                            fontSize: 18,
                            minFontSize: 6,
                            rounding: 0,
                            formatter: null
                        },
                        name: {
                            color: '#e0e0e0ff',
                            bold: false,
                            fontSize: 14,
                            minFontSize: 6
                        },
                        hollow: {
                            show: true,
                            total: {
                                show: true,
                                bold: false,
                                fontSize: 18,
                                color: '#e0e0e0ff',
                                text: 'Total',
                                offsetY: 0,
                                value: {
                                    color: '#e0e0e0ff',
                                    fontSize: 18,
                                    bold: true,
                                    suffix: '',
                                    prefix: '',
                                    offsetY: 0,
                                    rounding: 0,
                                    formatter: null
                                }
                            },
                            average: {
                                show: false,
                                bold: false,
                                fontSize: 18,
                                color: '#AAAAAAff',
                                text: 'Average',
                                offsetY: 0,
                                value: {
                                    color: '#e0e0e0ff',
                                    fontSize: 18,
                                    bold: true,
                                    suffix: '',
                                    prefix: '',
                                    offsetY: 0,
                                    rounding: 0,
                                    formatter: null
                                }
                            }
                        }
                    },
                    donut: {
                        radiusRatio: 0.3,
                        strokeWidth: 64,
                        borderWidth: 1,
                        useShadow: false,
                        shadowColor: '#1A1A1A',
                        emptyFill: '#E1E5E8',
                        selectedColor: '#0000001A',
                        borderColorAuto: true,
                        borderColor: '#CCCCCC'
                    }
                },
                comments: {
                    show: true,
                    showInTooltip: true,
                    width: 100,
                    offsetY: 0,
                    offsetX: 0
                },
                legend: {
                    show: false,
                    bold: false,
                    backgroundColor: '#FFFFFFff',
                    color: '#1A1A1Aff',
                    fontSize: 16,
                    roundingValue: 0,
                    roundingPercentage: 0,
                    showPercentage: true,
                    showValue: true,
                    position: 'bottom'
                },
                tooltip: {
                    show: true,
                    color: '#1A1A1Aff',
                    backgroundColor: '#FFFFFFff',
                    fontSize: 14,
                    customFormat: null,
                    borderRadius: 4,
                    borderColor: '#e1e5e8',
                    borderWidth: 1,
                    backgroundOpacity: 30,
                    position: 'center',
                    offsetY: 24,
                    smooth: true,
                    backdropFilter: true,
                    smoothForce: 0.18,
                    smoothSnapThreshold: 0.25,
                    showValue: true,
                    showPercentage: true,
                    roundingValue: 0,
                    roundingPercentage: 0
                }
            }
        }
        
    })

    console.log('Config:', config.value)
    console.log('Dataset:', dataset);

  return { config, dataset };
};
