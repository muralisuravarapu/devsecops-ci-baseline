function status() {
  return 'OK';
}
module.exports = status;
if (require.main === module) console.log(status());
