import test from 'node:test'
import assert from 'node:assert/strict'
import {entity,list} from '../src/api/contracts.js'
const project={id:'example-uuid',name:'Example'}
test('accepts raw and wrapped project entities',()=>{
  assert.deepEqual(entity(project,'project'),project)
  assert.deepEqual(entity({success:true,data:{project}},'project'),project)
  assert.deepEqual(entity({success:true,project},'project'),project)
  assert.deepEqual(entity({data:project},'project'),project)
})
test('accepts raw and wrapped lists',()=>{
  assert.deepEqual(list([project],'projects'),[project])
  assert.deepEqual(list({data:{projects:[project]}},'projects'),[project])
  assert.deepEqual(list({projects:[]},'projects'),[])
  assert.deepEqual(list({data:{rows:[project]}},'projects'),[project])
})
test('does not silently treat malformed or failed responses as empty data',()=>{
  assert.throws(()=>list({success:false,message:'Denied'},'projects'),/Denied/)
  assert.throws(()=>list({data:{}},'users'),/Unexpected users/)
  assert.throws(()=>entity({data:{}},'developer'),/Unexpected developer/)
})
