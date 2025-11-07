(function(){
var translateObjs = {};
function trans(a, b) {
    var c = arguments['length'] === 0x1 ? [arguments[0x0]] : Array['apply'](null, arguments);
    return translateObjs[c[0x0]] = c, '';
}
function regTextVar(a, b) {
    var c = ![];
    return d(b);
    function d(k, l) {
        switch (k['toLowerCase']()) {
        case 'title':
        case 'subtitle':
        case 'photo.title':
        case 'photo.description':
            var m = (function () {
                switch (k['toLowerCase']()) {
                case 'title':
                case 'photo.title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                case 'photo.description':
                    return 'media.data.description';
                }
            }());
            if (m)
                return function () {
                    var r, s, t = (l && l['viewerName'] ? this['getComponentByName'](l['viewerName']) : undefined) || this['getMainViewer']();
                    if (k['toLowerCase']()['startsWith']('photo'))
                        r = this['getByClassName']('PhotoAlbumPlayListItem')['filter'](function (v) {
                            var w = v['get']('player');
                            return w && w['get']('viewerArea') == t;
                        })['map'](function (v) {
                            return v['get']('media')['get']('playList');
                        });
                    else
                        r = this['_getPlayListsWithViewer'](t), s = j['bind'](this, t);
                    if (!c) {
                        for (var u = 0x0; u < r['length']; ++u) {
                            r[u]['bind']('changing', f, this);
                        }
                        c = !![];
                    }
                    return i['call'](this, r, m, s);
                };
            break;
        case 'tour.name':
        case 'tour.description':
            return function () {
                return this['get']('data')['tour']['locManager']['trans'](k);
            };
        default:
            if (k['toLowerCase']()['startsWith']('viewer.')) {
                var n = k['split']('.'), o = n[0x1];
                if (o) {
                    var p = n['slice'](0x2)['join']('.');
                    return d(p, { 'viewerName': o });
                }
            } else {
                if (k['toLowerCase']()['startsWith']('quiz.') && 'Quiz' in TDV) {
                    var q = undefined, m = (function () {
                            switch (k['toLowerCase']()) {
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                            case 'quiz.score':
                                return TDV['Quiz']['PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.time.remaining':
                                return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                            case 'quiz.time.elapsed':
                                return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                            case 'quiz.time.limit':
                                return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            case 'quiz.media.index':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                            case 'quiz.media.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                            case 'quiz.media.visited':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                            default:
                                var s = /quiz\.([\w_]+)\.(.+)/['exec'](k);
                                if (s) {
                                    q = s[0x1];
                                    switch ('quiz.' + s[0x2]) {
                                    case 'quiz.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                                    case 'quiz.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                                    case 'quiz.media.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                                    case 'quiz.media.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                                    case 'quiz.media.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                                    case 'quiz.media.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                                    case 'quiz.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                                    case 'quiz.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                                    case 'quiz.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                                    case 'quiz.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                                    case 'quiz.media.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                                    case 'quiz.media.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                                    }
                                }
                            }
                        }());
                    if (m)
                        return function () {
                            var r = this['get']('data')['quiz'];
                            if (r) {
                                if (!c) {
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, t[u]['id'], m), this);
                                            }
                                        } else
                                            r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, q, m), this);
                                    } else
                                        r['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], g['call'](this, m), this);
                                    c = !![];
                                }
                                try {
                                    var w = 0x0;
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                w += r['getObjective'](t[u]['id'], m);
                                            }
                                        } else
                                            w = r['getObjective'](q, m);
                                    } else {
                                        w = r['get'](m);
                                        if (m == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                            w += 0x1;
                                    }
                                    return w;
                                } catch (x) {
                                    return undefined;
                                }
                            }
                        };
                }
            }
            break;
        }
        return function () {
            return '';
        };
    }
    function e() {
        var k = this['get']('data');
        k['updateText'](k['translateObjs'][a]);
    }
    function f(k) {
        var l = k['data']['nextSelectedIndex'];
        if (l >= 0x0) {
            var m = k['source']['get']('items')[l], n = function () {
                    m['unbind']('begin', n, this), e['call'](this);
                };
            m['bind']('begin', n, this);
        }
    }
    function g(k) {
        return function (l) {
            k in l && e['call'](this);
        }['bind'](this);
    }
    function h(k, l) {
        return function (m, n) {
            k == m && l in n && e['call'](this);
        }['bind'](this);
    }
    function i(k, l, m) {
        for (var n = 0x0; n < k['length']; ++n) {
            var o = k[n], p = o['get']('selectedIndex');
            if (p >= 0x0) {
                var q = l['split']('.'), r = o['get']('items')[p];
                if (m !== undefined && !m['call'](this, r))
                    continue;
                for (var s = 0x0; s < q['length']; ++s) {
                    if (r == undefined)
                        return '';
                    r = 'get' in r ? r['get'](q[s]) : r[q[s]];
                }
                return r;
            }
        }
        return '';
    }
    function j(k, l) {
        var m = l['get']('player');
        return m !== undefined && m['get']('viewerArea') == k;
    }
}
var script = {"watermark":false,"scrollBarMargin":2,"id":"rootPlayer","propagateClick":false,"backgroundColor":["#FFFFFF"],"data":{"history":{},"locales":{"en":"locale/en.txt"},"textToSpeechConfig":{"pitch":1,"speechOnInfoWindow":false,"volume":1,"stopBackgroundAudio":false,"speechOnTooltip":false,"rate":1,"speechOnQuizQuestion":false},"displayTooltipInTouchScreens":true,"defaultLocale":"en","name":"Player7727"},"start":"this.init()","gap":10,"scripts":{"getComponentByName":TDV.Tour.Script.getComponentByName,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"setMeasurementsVisibility":TDV.Tour.Script.setMeasurementsVisibility,"setLocale":TDV.Tour.Script.setLocale,"executeAudioAction":TDV.Tour.Script.executeAudioAction,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"executeAudioActionByTags":TDV.Tour.Script.executeAudioActionByTags,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"toggleMeasurementsVisibility":TDV.Tour.Script.toggleMeasurementsVisibility,"getKey":TDV.Tour.Script.getKey,"getPlayListItemIndexByMedia":TDV.Tour.Script.getPlayListItemIndexByMedia,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"clone":TDV.Tour.Script.clone,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios,"quizStart":TDV.Tour.Script.quizStart,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"quizShowScore":TDV.Tour.Script.quizShowScore,"openLink":TDV.Tour.Script.openLink,"getQuizTotalObjectiveProperty":TDV.Tour.Script.getQuizTotalObjectiveProperty,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"setMeasurementUnits":TDV.Tour.Script.setMeasurementUnits,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"executeJS":TDV.Tour.Script.executeJS,"quizFinish":TDV.Tour.Script.quizFinish,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"getRootOverlay":TDV.Tour.Script.getRootOverlay,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"getPixels":TDV.Tour.Script.getPixels,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"setPlayListSelectedIndex":TDV.Tour.Script.setPlayListSelectedIndex,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"mixObject":TDV.Tour.Script.mixObject,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"getStateTextToSpeech":TDV.Tour.Script.getStateTextToSpeech,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"historyGoBack":TDV.Tour.Script.historyGoBack,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"createTween":TDV.Tour.Script.createTween,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"toggleTextToSpeechComponent":TDV.Tour.Script.toggleTextToSpeechComponent,"getModel3DInnerObject":TDV.Tour.Script.getModel3DInnerObject,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"playAudioList":TDV.Tour.Script.playAudioList,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"shareSocial":TDV.Tour.Script.shareSocial,"historyGoForward":TDV.Tour.Script.historyGoForward,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"getOverlays":TDV.Tour.Script.getOverlays,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"getActivePlayersWithViewer":TDV.Tour.Script.getActivePlayersWithViewer,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"playGlobalAudioWhilePlayActiveMedia":TDV.Tour.Script.playGlobalAudioWhilePlayActiveMedia,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"getAudioByTags":TDV.Tour.Script.getAudioByTags,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"init":TDV.Tour.Script.init,"getMainViewer":TDV.Tour.Script.getMainViewer,"updateIndexGlobalZoomImage":TDV.Tour.Script.updateIndexGlobalZoomImage,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"showPopupImage":TDV.Tour.Script.showPopupImage,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"initAnalytics":TDV.Tour.Script.initAnalytics,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"initOverlayGroupRotationOnClick":TDV.Tour.Script.initOverlayGroupRotationOnClick,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"cloneGeneric":TDV.Tour.Script.cloneGeneric,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"showWindow":TDV.Tour.Script.showWindow,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"setModel3DCameraSpot":TDV.Tour.Script.setModel3DCameraSpot,"startModel3DWithCameraSpot":TDV.Tour.Script.startModel3DWithCameraSpot,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"initQuiz":TDV.Tour.Script.initQuiz,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"textToSpeech":TDV.Tour.Script.textToSpeech,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"setMapLocation":TDV.Tour.Script.setMapLocation,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"disableVR":TDV.Tour.Script.disableVR,"cloneBindings":TDV.Tour.Script.cloneBindings,"clonePanoramaCamera":TDV.Tour.Script.clonePanoramaCamera,"enableVR":TDV.Tour.Script.enableVR,"setModel3DCameraWithCurrentSpot":TDV.Tour.Script.setModel3DCameraWithCurrentSpot,"toggleVR":TDV.Tour.Script.toggleVR,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"setObjectsVisibility":TDV.Tour.Script.setObjectsVisibility,"setModel3DCameraSequence":TDV.Tour.Script.setModel3DCameraSequence,"setValue":TDV.Tour.Script.setValue,"setDirectionalPanoramaAudio":TDV.Tour.Script.setDirectionalPanoramaAudio,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"registerKey":TDV.Tour.Script.registerKey,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"startPanoramaWithModel":TDV.Tour.Script.startPanoramaWithModel,"setObjectsVisibilityByID":TDV.Tour.Script.setObjectsVisibilityByID,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"getMediaByName":TDV.Tour.Script.getMediaByName,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"startMeasurement":TDV.Tour.Script.startMeasurement,"quizPauseTimer":TDV.Tour.Script.quizPauseTimer,"isPanorama":TDV.Tour.Script.isPanorama,"quizResumeTimer":TDV.Tour.Script.quizResumeTimer,"setObjectsVisibilityByTags":TDV.Tour.Script.setObjectsVisibilityByTags,"unregisterKey":TDV.Tour.Script.unregisterKey,"createTweenModel3D":TDV.Tour.Script.createTweenModel3D,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"existsKey":TDV.Tour.Script.existsKey,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"toggleMeasurement":TDV.Tour.Script.toggleMeasurement,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"translate":TDV.Tour.Script.translate,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"downloadFile":TDV.Tour.Script.downloadFile,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"cleanAllMeasurements":TDV.Tour.Script.cleanAllMeasurements,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"restartTourWithoutInteraction":TDV.Tour.Script.restartTourWithoutInteraction,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"cleanSelectedMeasurements":TDV.Tour.Script.cleanSelectedMeasurements,"stopMeasurement":TDV.Tour.Script.stopMeasurement,"resumePlayers":TDV.Tour.Script.resumePlayers},"scrollBarColor":"#000000","backgroundColorRatios":[0],"layout":"absolute","width":"100%","height":"100%","defaultMenu":["fullscreen","mute","rotation"],"class":"Player","hash": "6167ec90c67f32805a72031c6657e01a7e63a6ff15816558a2e7c67d5865f8aa", "definitions": [{"toolTipBackgroundColor":"#F6F6F6","playbackBarHeadHeight":15,"playbackBarHeadShadowColor":"#000000","playbackBarProgressBackgroundColorRatios":[0],"subtitlesTextShadowOpacity":1,"playbackBarHeadBorderSize":0,"playbackBarHeadBackgroundColorRatios":[0,1],"vrPointerColor":"#FFFFFF","subtitlesBackgroundOpacity":0.2,"progressBarBackgroundColor":["#3399FF"],"toolTipPaddingRight":6,"playbackBarBorderColor":"#FFFFFF","playbackBarBackgroundOpacity":1,"toolTipPaddingTop":4,"progressBorderColor":"#000000","playbackBarBorderRadius":0,"subtitlesFontFamily":"Arial","subtitlesTop":0,"toolTipFontSize":"1.11vmin","playbackBarProgressBorderColor":"#000000","playbackBarHeadShadow":true,"surfaceReticleSelectionColor":"#FFFFFF","toolTipFontFamily":"Arial","subtitlesBorderColor":"#FFFFFF","firstTransitionDuration":0,"vrPointerSelectionTime":2000,"progressBackgroundColor":["#000000"],"playbackBarHeadBackgroundColor":["#111111","#666666"],"playbackBarHeadBorderRadius":0,"toolTipBorderColor":"#767676","vrThumbstickRotationStep":20,"subtitlesFontColor":"#FFFFFF","toolTipFontColor":"#606060","playbackBarHeadBorderColor":"#000000","playbackBarBottom":5,"toolTipTextShadowColor":"#000000","playbackBarBorderSize":0,"progressBottom":10,"minWidth":100,"minHeight":50,"progressHeight":2,"toolTipShadowColor":"#333138","playbackBarBackgroundColor":["#FFFFFF"],"data":{"name":"Main Viewer"},"playbackBarHeight":10,"progressBorderSize":0,"progressBarBorderRadius":2,"id":"MainViewer","subtitlesTextShadowHorizontalLength":1,"propagateClick":false,"progressBarBorderSize":0,"subtitlesGap":0,"subtitlesTextShadowColor":"#000000","playbackBarHeadWidth":6,"subtitlesBackgroundColor":"#000000","playbackBarProgressBorderSize":0,"progressBorderRadius":2,"playbackBarBackgroundColorDirection":"vertical","subtitlesTextShadowVerticalLength":1,"progressBackgroundColorRatios":[0],"playbackBarRight":0,"progressRight":"33%","toolTipPaddingBottom":4,"progressOpacity":0.7,"subtitlesFontSize":"3vmin","playbackBarProgressBorderRadius":0,"progressBarBackgroundColorDirection":"horizontal","playbackBarProgressBackgroundColor":["#3399FF"],"progressBarBorderColor":"#000000","vrPointerSelectionColor":"#FF6600","height":"100%","progressLeft":"33%","playbackBarHeadShadowBlurRadius":3,"progressBarBackgroundColorRatios":[0],"toolTipPaddingLeft":6,"playbackBarHeadShadowOpacity":0.7,"surfaceReticleColor":"#FFFFFF","subtitlesBottom":50,"class":"ViewerArea","playbackBarLeft":0,"width":"100%"},{"horizontalAlign":"center","scrollBarMargin":2,"overflow":"scroll","id":"Container_4796DDA1_5C9E_224C_41C5_A78133AD8988","propagateClick":false,"backgroundOpacity":0,"left":"0%","scrollBarOpacity":0,"verticalAlign":"middle","data":{"name":"Icon"},"scrollBarColor":"#000000","top":"0%","layout":"vertical","width":"100%","height":"100%","children":["this.Image_436D3570_5C8A_62CC_41AC_16B47654046E","this.Label_4160664E_5C8F_EED7_41D6_75E246D80E99"],"class":"Container","visible":false,"minWidth":20,"minHeight":20},{"id":"SlideInEffect_7819A7E7_5C87_EDD4_41D0_482BFE2B2087","class":"SlideInEffect","easing":"cubic_in_out","from":"bottom"},{"id":"SlideInEffect_7819E7E7_5C87_EDD4_41C0_DEA6EDEE4EF0","class":"SlideInEffect","easing":"cubic_in_out","from":"top"},{"id":"SlideOutEffect_7819E7E7_5C87_EDD4_41D5_1E1E812394FA","class":"SlideOutEffect","easing":"cubic_in_out","to":"bottom"},{"click":"this.openLink(this.translate('LinkBehaviour_7EA9859F_5CBA_6275_41D4_08A8BCFB1AF9.source'), '_top')","scrollBarMargin":2,"overflow":"scroll","id":"Container_7E65346C_5CBE_62DB_41C6_A99A22509118","propagateClick":false,"shadowBlurRadius":10,"backgroundColor":["#8EBE20","#2F862C"],"data":{"initialScale":0.5,"name":"Start Button - bottom"},"right":50,"gap":10,"scrollBarOpacity":0,"paddingBottom":3,"borderRadius":10,"shadowVerticalLength":0,"shadowColor":"#000000","scrollBarColor":"#000000","backgroundColorRatios":[0,1],"childrenInteractionEnabled":false,"bottom":50,"layout":"absolute","width":142,"height":50,"contentOpaque":true,"children":["this.Button_7E65046C_5CBE_62DB_41D3_4851CE283D93"],"shadowSpread":1,"class":"Container","visible":false,"minWidth":20,"shadow":true,"cursor":"hand","minHeight":20,"shadowOpacity":0.1},{"horizontalAlign":"center","interactionEnabled":false,"id":"Image_436D3570_5C8A_62CC_41AC_16B47654046E","propagateClick":false,"backgroundOpacity":0,"verticalAlign":"middle","url":trans('Image_436D3570_5C8A_62CC_41AC_16B47654046E.url'),"data":{"name":"Image"},"width":800,"height":300,"scaleMode":"fit_outside","class":"Image","minWidth":1,"minHeight":1},{"horizontalAlign":"center","fontColor":"#FFFFFF","id":"Label_4160664E_5C8F_EED7_41D6_75E246D80E99","propagateClick":false,"fontSize":"30px","backgroundOpacity":0,"textShadowColor":"#000000","data":{"initialScale":0.5,"name":"Label3138"},"fontFamily":"Alpha Monday","text":trans('Label_4160664E_5C8F_EED7_41D6_75E246D80E99.text'),"textShadowHorizontalLength":1,"verticalAlign":"top","width":"100%","textShadowVerticalLength":1,"height":75,"class":"Label","textShadowOpacity":0.7,"minWidth":30,"minHeight":16},{"id":"SlideInEffect_781837E7_5C87_EDD4_41CD_8983A261C870","class":"SlideInEffect","easing":"cubic_in_out","from":"bottom"},{"data":{"label":"burghrecords__birds-singing-forest-scotland(chosic.com)"},"autoplay":true,"audio":"this.audiores_49F8A68F_5C8A_EE55_41C0_8DA75B40DED1","id":"audio_49DBB530_5C8A_624B_41AE_5BA0BE2986FB","loop":true,"class":"MediaAudio"},{"horizontalAlign":"center","interactionEnabled":false,"id":"Image_47B17E36_5C9A_1EB4_41D6_FCA46D1ACDE4","propagateClick":false,"backgroundOpacity":0,"right":"0%","url":trans('Image_47B17E36_5C9A_1EB4_41D6_FCA46D1ACDE4.url'),"data":{"name":"Clouds"},"bottom":0,"width":"100%","height":"74.973%","scaleMode":"fit_outside","class":"Image","visible":false,"minWidth":1,"minHeight":1},{"id":"FadeOutEffect_7819F7E7_5C87_EDD4_41D3_A805F354AD7B","class":"FadeOutEffect","easing":"cubic_in_out"},{"id":"mainPlayList","items":[{"media":"this.video_4A2C768D_5C8A_2E55_41AD_B3D695DBD15D","end":"this.trigger('tourEnded')","start":"this._initItemWithComps(this.mainPlayList, 0, [this.Image_47B17E36_5C9A_1EB4_41D6_FCA46D1ACDE4], 'begin', true, this.SlideInEffect_7819A7E7_5C87_EDD4_41D0_482BFE2B2087, 0, 0); this._initItemWithComps(this.mainPlayList, 0, [this.Image_47B17E36_5C9A_1EB4_41D6_FCA46D1ACDE4], 'end', false, this.FadeOutEffect_7819F7E7_5C87_EDD4_41D3_A805F354AD7B, 0, 0); this._initItemWithComps(this.mainPlayList, 0, [this.Container_4796DDA1_5C9E_224C_41C5_A78133AD8988], 'begin', true, this.SlideInEffect_7819E7E7_5C87_EDD4_41C0_DEA6EDEE4EF0, 0, 0); this._initItemWithComps(this.mainPlayList, 0, [this.Container_4796DDA1_5C9E_224C_41C5_A78133AD8988], 'end', false, this.SlideOutEffect_781817E7_5C87_EDD4_4199_FC54D8D8DBAC, 0, 0); this._initItemWithComps(this.mainPlayList, 0, [this.Container_7E65346C_5CBE_62DB_41C6_A99A22509118], 'begin', true, this.SlideInEffect_781837E7_5C87_EDD4_41CD_8983A261C870, 5000, 0); this._initItemWithComps(this.mainPlayList, 0, [this.Container_7E65346C_5CBE_62DB_41C6_A99A22509118], 'end', false, this.SlideOutEffect_7819E7E7_5C87_EDD4_41D5_1E1E812394FA, 0, 0); this.MainViewerVideoPlayer.set('displayPlaybackBar', false); this.MainViewerVideoPlayer.set('displayPlayOverlay', false); this.MainViewerVideoPlayer.set('clickAction', 'none'); this.changeBackgroundWhilePlay(this.mainPlayList, 0, '#000000')","begin":"this.executeAudioAction([this.audio_49DBB530_5C8A_624B_41AE_5BA0BE2986FB],'play',this.video_4A2C768D_5C8A_2E55_41AD_B3D695DBD15D,true,false,false); this.fixTogglePlayPauseButton(this.MainViewerVideoPlayer)","class":"VideoPlayListItem","player":"this.MainViewerVideoPlayer"}],"class":"PlayList"},{"clickAction":"play_pause","id":"MainViewerVideoPlayer","displayPlayOverlay":true,"displayPlaybackBar":true,"viewerArea":"this.MainViewer","class":"VideoPlayer"},{"fontColor":"#FFFFFF","pressedBackgroundOpacity":1,"pressedRollOverBackgroundColor":[],"paddingTop":0,"id":"Button_7E65046C_5CBE_62DB_41D3_4851CE283D93","fontSize":"21px","iconWidth":0,"backgroundColor":[],"fontFamily":"Satoshi Medium","paddingLeft":0,"data":{"name":"Appointment_Website","initialScale":0.5},"right":0,"paddingRight":0,"paddingBottom":0,"rollOverBackgroundColor":[],"verticalAlign":"middle","rollOverBackgroundOpacity":1,"borderRadius":5,"pressedBackgroundColorRatios":[],"pressedBackgroundColor":[],"rollOverShadow":false,"rollOverFontColor":"#FFFFFF","tabIndex":0,"backgroundColorRatios":[],"rollOverBackgroundColorRatios":[],"bottom":0,"width":"100%","height":"100%","pressedRollOverBackgroundColorRatios":[],"pressedShadowColor":"#FFCC00","borderColor":"#FFFFFF","class":"Button","iconHeight":0,"horizontalAlign":"center","label":trans('Button_7E65046C_5CBE_62DB_41D3_4851CE283D93.label'),"pressedFontColor":"#FFFFFF","layout":"horizontal","minWidth":1,"minHeight":1},{"id":"SlideOutEffect_781817E7_5C87_EDD4_4199_FC54D8D8DBAC","class":"SlideOutEffect","easing":"cubic_in_out","to":"top"},{"data":{"label":"Meghalaya Aeial View"},"width":3840,"video":"this.videores_48111AD3_5C8A_27CC_41C7_7901DE37AB4B","id":"video_4A2C768D_5C8A_2E55_41AD_B3D695DBD15D","height":2160,"end":"this.openLink(this.translate('LinkBehaviour_4AEE2C43_5C86_22CC_41B0_AC7296A93619.source'), '_top')","scaleMode":"fit_outside","class":"Video","label":trans('video_4A2C768D_5C8A_2E55_41AD_B3D695DBD15D.label'),"thumbnailUrl":"media/video_4A2C768D_5C8A_2E55_41AD_B3D695DBD15D_t.webp"},{"id":"audiores_49F8A68F_5C8A_EE55_41C0_8DA75B40DED1","mp3Url":trans('audiores_49F8A68F_5C8A_EE55_41C0_8DA75B40DED1.mp3Url'),"class":"AudioResource"},{"height":2160,"width":3840,"id":"videores_48111AD3_5C8A_27CC_41C7_7901DE37AB4B","hasAudio":false,"class":"VideoResource","levels":["this.videolevel_77FFC8A1_5C9A_624C_41C1_943346489A37"]},{"height":2160,"url":trans('videolevel_77FFC8A1_5C9A_624C_41C1_943346489A37.url'),"codec":"h264","width":3840,"id":"videolevel_77FFC8A1_5C9A_624C_41C1_943346489A37","type":"video/mp4","posterURL":trans('videolevel_77FFC8A1_5C9A_624C_41C1_943346489A37.posterURL'),"framerate":24,"class":"VideoResourceLevel","bitrate":14929}],"children":["this.MainViewer","this.Image_47B17E36_5C9A_1EB4_41D6_FCA46D1ACDE4","this.Container_4796DDA1_5C9E_224C_41C5_A78133AD8988","this.Container_7E65346C_5CBE_62DB_41C6_A99A22509118"],"minWidth":0,"minHeight":0};
if (script['data'] == undefined)
    script['data'] = {};
script['data']['translateObjs'] = translateObjs, script['data']['createQuizConfig'] = function () {
    var a = {};
    return this['get']('data')['translateObjs'] = translateObjs, a;
}, TDV['PlayerAPI']['defineScript'](script);
//# sourceMappingURL=script_device.js.map
})();
//Generated with v2025.1.38, Fri Nov 7 2025