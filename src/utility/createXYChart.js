import { ref } from 'vue';

export const createXYChart = (dataset) => {
    const config = ref({
        debug: false,
        theme: '',
        responsive: false,
        loading: false,
        events: {
            datapointEnter: null,
            datapointLeave: null,
            datapointClick: null
        },
        responsiveProportionalSizing: true,
        customPalette: [],
        useCssAnimation: false,
        downsample: {
            threshold: 500
        },
        chart: {
            fontFamily: 'inherit',
            backgroundColor: '#242424',
            color: '#e0e0e0ff',
            height: 600,
            width: 1000,
            annotations: [
                {
                    show: false,
                    yAxis: {
                        yTop: null,
                        yBottom: null,
                        label: {
                            text: '',
                            textAnchor: 'start',
                            position: 'start',
                            offsetX: 0,
                            offsetY: 0,
                            padding: {
                                top: 12,
                                right: 12,
                                bottom: 12,
                                left: 12
                            },
                            border: {
                                stroke: '#FFFFFF',
                                strokeWidth: 1,
                                rx: 0,
                                ry: 0
                            },
                            fontSize: 14,
                            color: '#e0e0e0ff',
                            backgroundColor: '#242424'
                        },
                        line: {
                            stroke: '#2D353C',
                            strokeWidth: 1,
                            strokeDasharray: 0
                        },
                        area: {
                            fill: '#e1e5e8',
                            opacity: 30
                        }
                    }
                }
            ],
            zoom: {
                show: true,
                color: '#e0e0e0ff',
                highlightColor: '#4A4A4A',
                fontSize: 14,
                useResetSlot: false,
                startIndex: null,
                endIndex: null,
                enableRangeHandles: true,
                enableSelectionDrag: true,
                focusOnDrag: false,
                focusRangeRatio: 0.2,
                minimap: {
                    show: true,
                    smooth: false,
                    selectedColor: '#e0e0e0ff',
                    selectedColorOpacity: 0.2,
                    lineColor: '#e0e0e0ff',
                    selectionRadius: 2,
                    indicatorColor: '#1A1A1A',
                    verticalHandles: false,
                    compact: true,
                    merged: true,
                    frameColor: '#CCCCCC'
                },
                preview: {
                    enable: true,
                    fill: '#CCCCCC50',
                    stroke: '#6A6A6Aff',
                    strokeWidth: 2,
                    strokeDasharray: 0
                },
                useDefaultFormat: true,
                timeFormat: 'yyyy-MM-dd HH:mm:ss',
                customFormat: null
            },
            padding: {
                top: 12,
                right: 12,
                bottom: 6,
                left: 6
            },
            highlighter: {
                color: '#e0e0e0ff',
                opacity: 5,
                useLine: false,
                lineDasharray: 2,
                lineWidth: 1
            },
            highlightArea: {
                show: false,
                from: 0,
                to: 0,
                color: '#e0e0e0ff',
                opacity: 20,
                caption: {
                    text: 'Caption',
                    fontSize: 20,
                    color: '#e0e0e0ff',
                    bold: false,
                    offsetY: 0,
                    width: 'auto',
                    padding: 3,
                    textAlign: 'center'
                }
            },
            timeTag: {
                show: false,
                backgroundColor: '#242424',
                color: '#e0e0e0ff',
                fontSize: 12,
                circleMarker: {
                    radius: 3,
                    color: '#e0e0e0ff'
                },
                useDefaultFormat: true,
                timeFormat: 'yyyy-MM-dd HH:mm:ss',
                customFormat: null
            },
            grid: {
                stroke: '#e1e5e8ff',
                showVerticalLines: false,
                showHorizontalLines: false,
                position: 'middle',
                frame: {
                    show: false,
                    stroke: '#E1E5E8ff',
                    strokeWidth: 2,
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round',
                    strokeDasharray: 0
                },
                labels: {
                    show: true,
                    color: '#e0e0e0ff',
                    fontSize: 16,
                    axis: {
                        yLabel: '',
                        yLabelOffsetX: 0,
                        xLabel: '',
                        xLabelOffsetY: 0,
                        fontSize: 12
                    },
                    zeroLine: {
                        show: true
                    },
                    xAxis: {
                        showBaseline: true,
                        showCrosshairs: true,
                        crosshairsAlwaysAtZero: false,
                        crosshairSize: 6
                    },
                    yAxis: {
                        position: 'left',
                        showBaseline: true,
                        showCrosshairs: true,
                        crosshairSize: 6,
                        commonScaleSteps: 10,
                        useIndividualScale: false,
                        useNiceScale: true,
                        stacked: false,
                        gap: 12,
                        labelWidth: 40,
                        formatter: null,
                        scaleMin: null,
                        scaleMax: null,
                        groupColor: '#1A1A1A',
                        scaleLabelOffsetX: 0,
                        scaleValueOffsetX: 0,
                        rounding: 1,
                        serieNameFormatter: null
                    },
                    xAxisLabels: {
                        color: '#e0e0e0ff',
                        show: true,
                        values: [
                            'JAN',
                            'FEB',
                            'MAR',
                            'APR',
                            'MAY',
                            'JUN',
                            'JUL',
                            'AUG',
                            'SEP',
                            'OCT',
                            'NOV',
                            'DEC',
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
                        fontSize: 18,
                        showOnlyFirstAndLast: false,
                        showOnlyAtModulo: false,
                        modulo: 12,
                        yOffset: 8,
                        rotation: 0,
                        autoRotate: {
                            enable: true,
                            angle: -30
                        }
                    }
                }
            },
            comments: {
                show: true,
                showInTooltip: true,
                width: 200,
                offsetX: 0,
                offsetY: 0
            },
            labels: {
                fontSize: 16,
                prefix: '',
                suffix: ''
            },
            legend: {
                color: '#e0e0e0ff',
                show: true,
                fontSize: 15,
                position: 'bottom'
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
                showTimeLabel: true,
                showValue: true,
                showPercentage: false,
                roundingValue: 0,
                roundingPercentage: 0,
                useDefaultTimeFormat: true,
                timeFormat: 'yyyy-MM-dd HH:mm:ss'
            },
            userOptions: {
                show: true,
                showOnChartHover: false,
                keepStateOnChartLeave: true,
                position: 'left',
                buttons: {
                    tooltip: true,
                    pdf: true,
                    csv: true,
                    img: true,
                    table: true,
                    labels: true,
                    fullscreen: true,
                    sort: false,
                    stack: true,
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
                    stack: 'Toggle stack mode',
                    annotator: 'Toggle annotator'
                },
                print: {
                    scale: 2,
                    orientation: 'auto',
                    overflowTolerance: 0.2
                }
            }
        },
        bar: {
            showTransition: true,
            transitionDurationMs: 300,
            borderRadius: 2,
            useGradient: true,
            periodGap: 0.1,
            innerGap: 0,
            border: {
                useSerieColor: false,
                strokeWidth: 1,
                stroke: '#FFFFFFff'
            },
            labels: {
                show: true,
                offsetY: -8,
                rounding: 0,
                color: '#e0e0e0ff',
                formatter: null
            },
            serieName: {
                show: false,
                offsetY: -6,
                useAbbreviation: true,
                abbreviationSize: 3,
                useSerieColor: true,
                color: '#e0e0e0ff',
                bold: false
            }
        },
        line: {
            showTransition: true,
            transitionDurationMs: 300,
            radius: 6,
            useGradient: false,
            strokeWidth: 2,
            cutNullValues: false,
            interLine: {
                pairs: [],
                colors: [],
                fillOpacity: 0.25
            },
            dot: {
                hideAboveMaxSerieLength: 62,
                useSerieColor: false,
                fill: '#FFFFFF',
                strokeWidth: 2
            },
            labels: {
                show: true,
                offsetY: -16,
                rounding: 0,
                color: '#e0e0e0ff',
                formatter: null
            },
            area: {
                useGradient: true,
                opacity: 20
            },
            tag: {
                followValue: true,
                formatter: null,
                fontSize: 14
            }
        },
        plot: {
            showTransition: true,
            transitionDurationMs: 300,
            radius: 6,
            useGradient: true,
            dot: {
                useSerieColor: true,
                fill: '#FFFFFF',
                strokeWidth: 0.5
            },
            labels: {
                show: true,
                offsetY: -8,
                rounding: 0,
                color: '#e0e0e0ff',
                formatter: null
            },
            tag: {
                followValue: true,
                formatter: null,
                fontSize: 14
            }
        },
        table: {
            useDialog: false,
            responsiveBreakpoint: 400,
            rounding: 0,
            sparkline: true,
            showSum: true,
            columnNames: {
                period: 'Period',
                total: 'Total'
            },
            th: {
                backgroundColor: '#242424',
                color: '#e0e0e0ff',
                outline: ''
            },
            td: {
                backgroundColor: '#242424',
                color: '#e0e0e0ff',
                outline: ''
            },
            useDefaultTimeFormat: true,
            timeFormat: 'yyyy-MM-dd HH:mm:ss'
        },
        showTable: false
    });
    return { config, dataset };
};