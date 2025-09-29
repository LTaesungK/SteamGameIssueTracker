import { ref } from 'vue';

export const createHeatmapChart = (dataset) => {
    const config = ref({
        debug: false,
        loading: false,
        responsive: false,
        events: {
            datapointEnter: null,
            datapointLeave: null,
            datapointClick: null
        },
        theme: '',
        style: {
            fontFamily: 'inherit',
            backgroundColor: '#242424',
            color: '#e0e0e0ff',
            layout: {
                height: 300,
                width: 1000,
                padding: {
                    top: -10,
                    right: -30,
                    bottom: 0,
                    left: 0
                },
                cells: {
                    rowTotal: {
                        value: {
                            show: true
                        },
                        color: {
                            show: true
                        }
                    },
                    columnTotal: {
                        value: {
                            show: false,
                            rotation: 0,
                            autoRotate: {
                                enable: true,
                                angle: -30
                            },
                            offsetX: 0,
                            offsetY: 0
                        },
                        color: {
                            show: false
                        }
                    },
                    value: {
                        show: true,
                        fontSize: 18,
                        bold: true,
                        roundingValue: 0,
                        color: '#e0e0e0ff',
                        formatter: null
                    },
                    colors: {
                        hot: '#ff6400',
                        cold: '#6376DD',
                        underlayer: '#FFFFFF'
                    },
                    spacing: 2,
                    selected: {
                        border: 2,
                        color: '#e0e0e0ff'
                    }
                },
                dataLabels: {
                    prefix: '',
                    suffix: '',
                    xAxis: {
                        show: true,
                        values: [
                          "w52", "", "", "", "w4", "", "", "", "w8", "", "", "", "w12", "", "", "", "w16", "", "", "", "w20", "", "", "", "w24", "", "", "", "w28", "", "", "", "w32", "", "", "", "w36", "", "", "", "w40", "", "", "", "w44", "", "", "", "w48", "", "", "", "w52"
                        ],
                        datetimeFormatter: {
                            enable: false,
                            locale: 'en',
                            useUTC: false,
                            januaryAsYear: false,
                            options: {
                                year: 'yyyy',
                                month: 'MMM \'yy',
                                day: 'dd MMM',
                                hour: 'HH:mm',
                                minute: 'HH:mm:ss',
                                second: 'HH:mm:ss'
                            }
                        },
                        showOnlyAtModulo: null,
                        rotation: 0,
                        autoRotate: {
                            enable: true,
                            angle: 0
                        },
                        fontSize: 10,
                        color: '#e0e0e0ff',
                        bold: true,
                        offsetX: 0,
                        offsetY: 0
                    },
                    yAxis: {
                        show: true,
                        values: [],
                        datetimeFormatter: {
                            enable: false,
                            locale: 'en',
                            useUTC: false,
                            januaryAsYear: false,
                            options: {
                                year: 'yyyy',
                                month: 'MMM \'yy',
                                day: 'dd MMM',
                                hour: 'HH:mm',
                                minute: 'HH:mm:ss',
                                second: 'HH:mm:ss'
                            }
                        },
                        fontSize: 11,
                        color: '#e0e0e0ff',
                        bold: true,
                        offsetX: 0,
                        offsetY: 0
                    }
                }
            },
            title: {
                text: '',
                color: '#e0e0e0ff',
                fontSize: 20,
                bold: true,
                textAlign: 'center',
                paddingLeft: 0,
                paddingRight: 0,
                subtitle: {
                    color: '#e0e0e0ff',
                    text: '',
                    fontSize: 16,
                    bold: false
                }
            },
            legend: {
                show: true,
                bold: true,
                backgroundColor: '#242424',
                color: '#e0e0e0ff',
                fontSize: 12,
                roundingValue: 0,
                width: 24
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
                roundingValue: 0
            }
        },
        userOptions: {
            show: true,
            showOnChartHover: true,
            keepStateOnChartLeave: true,
            position: 'right',
            buttons: {
                tooltip: true,
                pdf: true,
                csv: true,
                img: true,
                table: false,
                labels: false,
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
                fullscreen: 'Toggle fullscreen',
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
            colNames: {
                xAxis: 'X'
            },
            th: {
                backgroundColor: '#242424',
                color: '#e0e0e0ff',
                outline: 'none'
            },
            td: {
                backgroundColor: '#242424',
                color: '#e0e0e0ff',
                outline: 'none',
                roundingValue: 0
            }
        }
    });
    
    return { config, dataset };
};