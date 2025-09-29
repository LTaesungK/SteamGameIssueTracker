import { ref } from 'vue';

export const createHoriBarChart = (dataset) => {
    const config = ref({
        debug: false,
        loading: false,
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
        style: {
            fontFamily: 'inherit',
            chart: {
                backgroundColor: '#242424',
                color: '#e0e0e0ff',
                layout: {
                    bars: {
                        sort: 'desc',
                        useStroke: false,
                        strokeWidth: 2,
                        height: 25,
                        gap: 20,
                        borderRadius: 4,
                        offsetX: 64,
                        paddingRight: 0,
                        useGradient: true,
                        gradientIntensity: 20,
                        fillOpacity: 40,
                        underlayerColor: '#e0e0e0ff',
                        dataLabels: {
                            color: '#e0e0e0ff',
                            bold: true,
                            fontSize: 12,
                            value: {
                                show: true,
                                roundingValue: 0,
                                prefix: '',
                                suffix: '',
                                formatter: null
                            },
                            percentage: {
                                show: true,
                                roundingPercentage: 2
                            },
                            offsetX: 0
                        },
                        nameLabels: {
                            show: false,
                            color: '#e0e0e0ff',
                            bold: false,
                            fontSize: 10,
                            offsetX: 0
                        },
                        parentLabels: {
                            show: true,
                            color: '#e0e0e0ff',
                            bold: false,
                            fontSize: 10,
                            offsetX: 0
                        }
                    },
                    highlighter: {
                        color: '#e0e0e0ff',
                        opacity: 5
                    },
                    separators: {
                        show: false,
                        color: '#242424',
                        strokeWidth: 1,
                        fullWidth: true
                    }
                },
                legend: {
                    show: true,
                    bold: true,
                    backgroundColor: '#242424',
                    color: '#e0e0e0ff',
                    fontSize: 14,
                    position: 'top',
                    roundingValue: 0,
                    roundingPercentage: 2,
                    prefix: '',
                    suffix: ''
                },
                tooltip: {
                    show: true,
                    color: '#e0e0e0ff',
                    backgroundColor: '#242424',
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
                    roundingPercentage: 2,
                    prefix: '',
                    suffix: ''
                }
            }
        },
        userOptions: {
            show: true,
            showOnChartHover: true,
            keepStateOnChartLeave: true,
            position: 'left',
            buttons: {
                tooltip: true,
                pdf: true,
                csv: true,
                img: true,
                table: false,
                labels: false,
                fullscreen: true,
                sort: true,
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
                fullscreen: 'Toggle fullscreen',
                sort: 'Toggle sort',
                annotator: 'Toggle annotator'
            },
            print: {
                scale: 2,
                orientation: 'auto',
                overflowTolerance: 0.2
            }
        },
        table: {
            show: false,
            responsiveBreakpoint: 400,
            useDialog: false,
            th: {
                backgroundColor: '#242424',
                color: '#e0e0e0ff',
                outline: 'none'
            },
            td: {
                backgroundColor: '#242424',
                color: '#e0e0e0ff',
                outline: 'none',
                roundingValue: 0,
                roundingPercentage: 2,
                prefix: '',
                suffix: ''
            }
        },
        translations: {
            parentName: 'Group',
            childName: 'Report Type',
            value: 'Count',
            percentageToTotal: 'Percentage to Total',
            percentageToSerie: '% / group'
        }
    });
    return { config, dataset };
};