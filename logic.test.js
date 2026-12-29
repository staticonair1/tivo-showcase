'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {searchExercises,portionEnergy,remainingSeconds,summarizeEntries}=require('./logic.js');
test('catalogue category and query combine',()=>{assert.equal(searchExercises('bar','Pull').length,1);assert.equal(searchExercises('bar','Push').length,0);assert.equal(searchExercises('','All').length,4);});
test('unknown energy is distinct from measured zero',()=>{assert.equal(portionEnergy(null,2),null);assert.equal(portionEnergy(0,2),0);assert.equal(portionEnergy(80,1.5),120);assert.throws(()=>portionEnergy(80,-1));});
test('known subtotal does not claim incomplete total',()=>{assert.deepEqual(summarizeEntries([{energy:0},{energy:null},{energy:120}]),{known:120,unknown:1});});
test('timer is clamped and rounded',()=>{assert.equal(remainingSeconds(5000,3501),2);assert.equal(remainingSeconds(5000,6000),0);});