function Notification({ hasNewMessagges}) {
 return (

    <div>
      <h2>Inbox</h2>

      {hasNewMessagges && <p>You have new messagges!</p>}
      {hasNewMessagges && <h2>fariimo ayaa kuu yaal</h2>}
        
    </div>
  );

}
export default Notification;