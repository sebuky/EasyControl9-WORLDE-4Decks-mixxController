var EasyControl9 = {};

// =========================
// DECKS
// =========================
EasyControl9.deck1 = "[Channel1]";
EasyControl9.deck2 = "[Channel2]";
EasyControl9.deck3 = "[Channel3]";
EasyControl9.deck4 = "[Channel4]";
EasyControl9.master = "[Master]";

EasyControl9.shift1 = false;

//
// cues shift
//
EasyControl9.shiftToCue = function (c, cc, v) {
    EasyControl9.shift1 = v > 0;
};

EasyControl9.jumpToCue = function (idCue) { 
    
    var d = EasyControl9.activeDeck();

    var enabled = engine.getValue(
        d,
        "hotcue_" + idCue + "_enabled"
    );

    var action = enabled
        ? "hotcue_" + idCue + "_activate"
        : "hotcue_" + idCue + "_set";

    engine.setValue(d, action, 1);
};

// =========================
// INFINITE KNOB PB
// =========================


EasyControl9.pitchBendKnob = function(c, cc, v) {

    var d = EasyControl9.activeDeck();

    // convertir 0-127 a zoom 1-10
    var zoom = 1 + (cc / 127) * 9;

    engine.setValue(d, "waveform_zoom", zoom);
};

// =========================
// ACTIVE DECK
// =========================
EasyControl9.currentDeck = EasyControl9.deck1;

EasyControl9.setDeck1 = function(c, cc, v) {
    if (v > 0) {

        if (EasyControl9.shift1) {
                EasyControl9.jumpToCue(1);
        }
        else
        {
            EasyControl9.currentDeck = EasyControl9.deck1;
        }


        
    }
};

EasyControl9.setDeck2 = function(c, cc, v) {
    if (v > 0) {
        if (EasyControl9.shift1) {
                EasyControl9.jumpToCue(2);
        }
        else
        {   
            EasyControl9.currentDeck = EasyControl9.deck2;   
        }
    }
};

EasyControl9.setDeck3 = function(c, cc, v) {
    if (v > 0) {
        if (EasyControl9.shift1) {
                EasyControl9.jumpToCue(3);
        }
        else
        {
            EasyControl9.currentDeck = EasyControl9.deck3;    
        }
        
    }
};

EasyControl9.setDeck4 = function(c, cc, v) {
    if (v > 0) {
        if (EasyControl9.shift1) {
                EasyControl9.jumpToCue(4);
        }
        else
        {
            EasyControl9.currentDeck = EasyControl9.deck4;    
        }
        
    }
};

EasyControl9.activeDeck = function() {
    return EasyControl9.currentDeck;
};

// =========================
// INIT
// =========================
EasyControl9.init = function() {
    console.log("WORLDE EasyControl9 4 Deck loaded");
};

EasyControl9.shutdown = function() {};

// =========================
// HELPERS
// =========================
EasyControl9.scale = function(v, min, max) {
    return min + (v / 127) * (max - min);
};

// =========================
// VOLUMES
// =========================
EasyControl9.volumeD1 = function(c, cc, v) {
    engine.setParameter(EasyControl9.deck1, "volume", v / 127);
};

EasyControl9.volumeD2 = function(c, cc, v) {
    engine.setParameter(EasyControl9.deck2, "volume", v / 127);
};

EasyControl9.volumeD3 = function(c, cc, v) {
    engine.setParameter(EasyControl9.deck3, "volume", v / 127);
};

EasyControl9.volumeD4 = function(c, cc, v) {
    engine.setParameter(EasyControl9.deck4, "volume", v / 127);
};

//
// eq
//

EasyControl9.fxD1_1 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck1, "filterHigh", v / 127);
};

EasyControl9.fxD1_2 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck1, "filterMid", v / 127);
};

EasyControl9.fxD1_3 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck1, "filterLow", v / 127);
};

EasyControl9.fxD2_1 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck2, "filterHigh", v / 127);
};

EasyControl9.fxD2_2 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck2, "filterMid", v / 127);
};

EasyControl9.fxD2_3 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck2, "filterLow", v / 127);
};

EasyControl9.fxD3_1 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck3, "filterHigh", v / 127);
};

EasyControl9.fxD3_2 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck3, "filterMid", v / 127);
};

EasyControl9.fxD3_3 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck3, "filterLow", v / 127);
};

EasyControl9.fxD4_1 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck4, "filterHigh", v / 127);
};

EasyControl9.fxD4_2 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck4, "filterMid", v / 127);
};

EasyControl9.fxD4_3 = function (c, cc, v) {
    engine.setParameter(EasyControl9.deck4, "filterLow", v / 127);
};

// =========================
// PITCH / RATE
// =========================
EasyControl9.pitchD1 = function(c, cc, v) {
    engine.setValue(EasyControl9.deck1, "rate", (v / 127) * 2 - 1);
};

EasyControl9.pitchD2 = function(c, cc, v) {
    engine.setValue(EasyControl9.deck2, "rate", (v / 127) * 2 - 1);
};

EasyControl9.pitchD3 = function(c, cc, v) {
    engine.setValue(EasyControl9.deck3, "rate", (v / 127) * 2 - 1);
};

EasyControl9.pitchD4 = function(c, cc, v) {
    engine.setValue(EasyControl9.deck4, "rate", (v / 127) * 2 - 1);
};

// =========================
// FILTERS (MOOG)
// =========================
EasyControl9.filterD1 = function(c, cc, v) {
    engine.setParameter("[QuickEffectRack1_[Channel1]]", "super1", v / 127);
};

EasyControl9.filterD2 = function(c, cc, v) {
    engine.setParameter("[QuickEffectRack1_[Channel2]]", "super1", v / 127);
};

EasyControl9.filterD3 = function(c, cc, v) {
    engine.setParameter("[QuickEffectRack1_[Channel3]]", "super1", v / 127);
};

EasyControl9.filterD4 = function(c, cc, v) {
    engine.setParameter("[QuickEffectRack1_[Channel4]]", "super1", v / 127);
};

EasyControl9.filterCurrent = function(c, cc, value){

    var val = value / 127;
    var deck = EasyControl9.activeDeck();
    
    // Construir el grupo del QuickEffect dinámicamente
    var quickEffectGroup = "[QuickEffectRack1_" + deck + "]";
    engine.setParameter(quickEffectGroup, "super1", val);
};


// =========================
// MASTER / CROSS
// =========================
EasyControl9.masterVolume = function(c, cc, v) {
    engine.setParameter(EasyControl9.master, "gain", v / 127);
};

EasyControl9.crossfade = function(c, cc, v) {
    engine.setValue(EasyControl9.master, "crossfader",
        EasyControl9.scale(v, -1, 1));
};

// =========================
// PLAY / CUE
// =========================
EasyControl9.transportPlay = function(c, cc, v) {
    if (!v) return;
    script.toggleControl(EasyControl9.activeDeck(), "play");
};

EasyControl9.transportStop = function(c, cc, v) {
    if (!v) return;
    engine.setValue(EasyControl9.activeDeck(), "cue_default", 1);
};

// =========================
// LOAD
// =========================
EasyControl9.loadActive = function(c, cc, v) {
    if (!v) return;
    engine.setValue(EasyControl9.activeDeck(), "LoadSelectedTrack", 1);
};

// =========================
// SYNC
// =========================
EasyControl9.syncActive = function(c, cc, v) {
    if (!v) return;
    script.toggleControl(EasyControl9.activeDeck(), "sync_enabled");
};

// =========================
// HEADPHONE CUE
// =========================
EasyControl9.headphoneCue = function(c, cc, v) {
    if (!v) return;
    script.toggleControl(EasyControl9.activeDeck(), "pfl");
};

// =========================
// LOOP
// =========================
EasyControl9.loopToggle = function(c, cc, v) {
    if (!v) return;
    var d = EasyControl9.activeDeck();
    if (!d) return;

    engine.setValue(d, "beatloop_activate", 1);
};


EasyControl9.loopHalf = function(c, cc, v) {
    if (!v) return;

    if (EasyControl9.shift1) {
                EasyControl9.jumpToCue(5);
    }
    else
    {
        engine.setValue(EasyControl9.activeDeck(), "loop_halve", 1);
    }
    
};

EasyControl9.loopDouble = function(c, cc, v) {
    if (!v) return;

    if (EasyControl9.shift1) {
                EasyControl9.jumpToCue(6);
    }
    else
    {
        engine.setValue(EasyControl9.activeDeck(), "loop_double", 1);
    }

    
};

// =========================
// BEATJUMP
// =========================
EasyControl9.jumpForward = function(c, cc, v) {
    if (!v) return;
    engine.setValue(EasyControl9.activeDeck(), "beatjump_forward", 1);
};

EasyControl9.jumpBackward = function(c, cc, v) {
    if (!v) return;
    engine.setValue(EasyControl9.activeDeck(), "beatjump_backward", 1);
};

EasyControl9.jumpSizeUp = function(c, cc, v) {
    if (!v) return;

    if (EasyControl9.shift1) {
                EasyControl9.jumpToCue(8);
    }
    else
    {
        var d = EasyControl9.activeDeck();
        var size = engine.getValue(d, "beatjump_size");

        engine.setValue(d, "beatjump_size", size * 2);
    }

    
};

EasyControl9.jumpSizeDown = function(c, cc, v) {
    if (!v) return;

    if (EasyControl9.shift1) {
                EasyControl9.jumpToCue(7);
    }
    else
    {
        var d = EasyControl9.activeDeck();
        var size = engine.getValue(d, "beatjump_size");

        engine.setValue(d, "beatjump_size", Math.max(1, size / 2));
    }

    
};

//
// FX
// 

EasyControl9.faderFxD1_1 = function(c,cc,v){
    engine.setParameter("[EffectRack1_EffectUnit1_Effect1]", "meta", v/127);
};

EasyControl9.faderFxD1_2 = function(c,cc,v){
    engine.setParameter("[EffectRack1_EffectUnit1_Effect2]", "meta", v/127);
};

EasyControl9.faderFxD2_1 = function(c,cc,v){
    engine.setParameter("[EffectRack1_EffectUnit2_Effect1]", "meta", v/127);
};

EasyControl9.faderFxD2_2 = function(c,cc,v){
    engine.setParameter("[EffectRack1_EffectUnit2_Effect2]", "meta", v/127);
};

// =========================
// BROWSER
// =========================
EasyControl9.navPrev = function(c, cc, v) {
    if (!v) return;
    engine.setValue("[Library]", "MoveUp", 1);
};

EasyControl9.navNext = function(c, cc, v) {
    if (!v) return;
    engine.setValue("[Library]", "MoveDown", 1);
};