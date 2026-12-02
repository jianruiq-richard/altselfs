import test from 'node:test';
import assert from 'node:assert/strict';
import { downloadPlatform } from './desktop-download';

test('default and explicitly selected OS select the correct installer', () => {
 const win = new Headers({'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 'sec-ch-ua-arch':'"x86"'});
 const mac = new Headers({'sec-ch-ua-platform':'"macOS"', 'sec-ch-ua-arch':'"x86"'});
 assert.equal(downloadPlatform(new URLSearchParams(), win), 'win32-x64');
 assert.equal(downloadPlatform(new URLSearchParams(), mac), 'darwin-x64');
 assert.equal(downloadPlatform(new URLSearchParams('arch=x64'), win), 'darwin-x64');
 assert.equal(downloadPlatform(new URLSearchParams('platform=win32-x64'), mac),'win32-x64');
 assert.equal(downloadPlatform(new URLSearchParams(),new Headers({'user-agent':'iPhone like Mac OS X'})),null);
 assert.equal(downloadPlatform(new URLSearchParams('platform=arbitrary'),win),null);
});
