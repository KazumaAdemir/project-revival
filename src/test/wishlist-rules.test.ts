import {describe,it,expect} from 'vitest';
import {validateVisitorName,canReserve} from '@/lib/wishlist-rules';
describe('Source reservation rules',()=>{
 it('only available gifts can be reserved',()=>{expect(canReserve('available')).toBe(true);expect(canReserve('reserved')).toBe(false);expect(canReserve('gifted')).toBe(false);});
 it('requires a first name of at most 50 characters',()=>{expect(validateVisitorName('   ')).not.toBeNull();expect(validateVisitorName('João')).toBeNull();expect(validateVisitorName('a'.repeat(50))).toBeNull();expect(validateVisitorName('a'.repeat(51))).not.toBeNull();});
});
